/*
 * Motion runtime for the site. Framework-agnostic: React components call these from effects,
 * and every function returns a cleanup. Everything honours prefers-reduced-motion.
 */

const noop = () => {};

export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function onThemeChange(fn: () => void) {
  const mo = new MutationObserver(fn);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}

const esc = (v: string) =>
  v.replace(/[<&]/g, (m) => (m === "<" ? "&lt;" : "&amp;"));

/* ------------------------------------------------------------------ */
/* Reveals                                                              */
/* [data-reveal="up|scale|words|stagger"] · .mark (highlighter) · [data-count] */
/* ------------------------------------------------------------------ */

function splitWords(root: ParentNode) {
  root
    .querySelectorAll<HTMLElement>('[data-reveal="words"]:not([data-split])')
    .forEach((el) => {
      // keep inline <em> styling: split each text node, preserving element wrappers
      el.dataset.split = "true";
      const readable = el.textContent ?? "";
      let i = 0;
      const walk = (node: Node): string => {
        if (node.nodeType === Node.TEXT_NODE) {
          return (node.textContent ?? "")
            .split(/(\s+)/)
            .map((part) =>
              /^\s+$/.test(part) || !part
                ? part
                : `<span class="w-mask"><span class="w" style="--i:${i++}">${esc(part)}</span></span>`,
            )
            .join("");
        }
        if (node instanceof HTMLElement) {
          // keep the element (and its classes) — only its text is split
          const clone = node.cloneNode(false) as HTMLElement;
          clone.innerHTML = Array.from(node.childNodes).map(walk).join("");
          return clone.outerHTML;
        }
        return "";
      };
      const html = Array.from(el.childNodes).map(walk).join("");
      el.innerHTML = `<span class="vh">${esc(readable)}</span><span aria-hidden="true">${html}</span>`;
    });
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  if (reducedMotion()) return;
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / 1400);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function reveals(root: ParentNode = document) {
  (window as unknown as { __motion?: boolean }).__motion = true;
  splitWords(root);
  const els = Array.from(
    root.querySelectorAll<HTMLElement>("[data-reveal], .mark, [data-count]"),
  );
  els.forEach((el) => {
    if (el.dataset.reveal === "stagger")
      Array.from(el.children).forEach((c, i) =>
        (c as HTMLElement).style.setProperty("--i", String(i)),
      );
  });
  const show = (el: HTMLElement) => {
    el.dataset.inView = "true";
    if (el.dataset.count && !el.dataset.counted) {
      el.dataset.counted = "true";
      countUp(el);
    }
  };
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    els.forEach(show);
    return noop;
  }
  // Reveals replay in both directions: an element animates in whenever it enters the
  // viewport, and resets once it has scrolled fully out of view (above or below).
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) {
          show(el);
          return;
        }
        const r = e.boundingClientRect;
        if (r.bottom < 0 || r.top > window.innerHeight)
          delete el.dataset.inView;
      }),
    { rootMargin: "0px 0px -10% 0px" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ------------------------------------------------------------------ */
/* Particle text: thousands of dots that assemble into a word, then     */
/* fly apart and re-form as the next one. The pointer pushes them away.  */
/* ------------------------------------------------------------------ */

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  hot: boolean;
};

export function particleText(
  canvas: HTMLCanvasElement,
  words: string[],
  /** Called with the index of the word currently formed (on start and on every change). */
  onWord?: (index: number) => void,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !words.length) return noop;
  const reduce = reducedMotion();
  let w = 0;
  let h = 0;
  let dpr = 1;
  let targets: [number, number][][] = [];
  const parts: P[] = [];
  let wordIndex = 0;
  let paper = "#ece8e1";
  let lime = "#ff4a3f";
  let mx = -1e4;
  let my = -1e4;
  let disposed = false;

  const readColors = () => {
    paper = cssVar("--on-char") || paper;
    lime = cssVar("--red-bright") || lime;
  };
  readColors();

  const sample = (word: string): [number, number][] => {
    const off = document.createElement("canvas");
    off.width = Math.max(1, Math.floor(w));
    off.height = Math.max(1, Math.floor(h));
    const o = off.getContext("2d");
    if (!o) return [];
    let size = Math.min(h * 0.46, (w * 1.2) / Math.max(4, word.length));
    const family =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-archivo")
        .trim() || "sans-serif";
    o.textAlign = "center";
    o.textBaseline = "middle";
    const setFont = () => {
      o.font = `700 ${size}px ${family}, sans-serif`;
      // the expanded cut of Archivo, where the browser supports it
      (o as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch =
        "expanded";
    };
    setFont();
    const measured = o.measureText(word).width;
    if (measured > w * 0.88) {
      size *= (w * 0.88) / measured;
      setFont();
    }
    o.fillStyle = "#000";
    o.fillText(word, w / 2, h / 2);
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const gap = w < 420 ? 4 : 5;
    const pts: [number, number][] = [];
    for (let y = 0; y < off.height; y += gap) {
      for (let x = 0; x < off.width; x += gap) {
        if (data[(y * off.width + x) * 4 + 3]! > 128) pts.push([x, y]);
      }
    }
    return pts;
  };

  const assign = () => {
    const pts = targets[wordIndex] ?? [];
    if (!pts.length) return;
    // shuffle so particles travel in criss-crossing paths between words
    const order = pts.map((_, i) => i).sort(() => Math.random() - 0.5);
    parts.forEach((p, i) => {
      const t = pts[order[i % order.length]!]!;
      p.tx = t[0];
      p.ty = t[1];
    });
  };

  const build = () => {
    targets = words.map(sample);
    const need = Math.min(2400, Math.max(...targets.map((t) => t.length)));
    while (parts.length < need) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0,
        vy: 0,
        tx: 0,
        ty: 0,
        hot: Math.random() < 0.16,
      });
    }
    parts.length = need;
    assign();
    if (reduce) parts.forEach((p) => ((p.x = p.tx), (p.y = p.ty)));
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (w && h) build();
    draw();
  };

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      ctx.fillStyle = p.hot ? lime : paper;
      const s = p.hot ? 3 : 2.4;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    // the pointer, drawn as a red dot (only inside this box)
    if (mx > -1e3) {
      ctx.fillStyle = lime;
      ctx.beginPath();
      ctx.arc(mx, my, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const step = (dt: number) => {
    const k = 0.0009 * dt;
    const damp = Math.pow(0.86, dt / 16);
    for (const p of parts) {
      p.vx += (p.tx - p.x) * k;
      p.vy += (p.ty - p.y) * k;
      const dx = p.x - mx;
      const dy = p.y - my;
      const d2 = dx * dx + dy * dy;
      if (d2 < 9000) {
        const f = (1 - d2 / 9000) * 0.9;
        const d = Math.sqrt(d2) || 1;
        p.vx += (dx / d) * f * dt * 0.12;
        p.vy += (dy / d) * f * dt * 0.12;
      }
      p.vx *= damp;
      p.vy *= damp;
      p.x += p.vx * dt * 0.06;
      p.y += p.vy * dt * 0.06;
    }
  };

  const ro = new ResizeObserver(resize);
  // wait for the display font so the sampled letterforms are Archivo, not the fallback
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    if (!disposed) ro.observe(canvas);
  });
  const offTheme = onThemeChange(() => {
    readColors();
    draw();
  });
  if (reduce) {
    return () => {
      disposed = true;
      ro.disconnect();
      offTheme();
    };
  }

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
  };
  const onLeave = () => {
    mx = my = -1e4;
  };
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);

  onWord?.(wordIndex);
  let visible = true;
  const io = new IntersectionObserver(
    ([e]) => (visible = Boolean(e?.isIntersecting)),
  );
  io.observe(canvas);
  const timer = window.setInterval(() => {
    if (!visible || document.hidden) return;
    wordIndex = (wordIndex + 1) % words.length;
    onWord?.(wordIndex);
    // a small burst before re-forming
    parts.forEach((p) => {
      p.vx += (Math.random() - 0.5) * 18;
      p.vy += (Math.random() - 0.5) * 18;
    });
    assign();
  }, 2800);

  let raf = 0;
  let last = performance.now();
  const frame = (t: number) => {
    const dt = Math.min(48, t - last);
    last = t;
    if (visible && !document.hidden) {
      step(dt);
      draw();
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    window.clearInterval(timer);
    io.disconnect();
    ro.disconnect();
    offTheme();
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerleave", onLeave);
  };
}

/* ------------------------------------------------------------------ */
/* Stacking cards: each card is sticky; as the next one slides over it,  */
/* the one underneath scales down and dims (--cover: 0 → 1).             */
/* ------------------------------------------------------------------ */

export function stackCards(root: ParentNode = document) {
  if (reducedMotion()) return noop;
  let raf = 0;
  const update = () => {
    raf = 0;
    root.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
      const cards = Array.from(
        stack.querySelectorAll<HTMLElement>("[data-stack-card]"),
      );
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return card.style.setProperty("--cover", "0");
        const r = card.getBoundingClientRect();
        const n = next.getBoundingClientRect();
        const cover = Math.max(
          0,
          Math.min(1, 1 - (n.top - r.top) / Math.max(1, r.height)),
        );
        card.style.setProperty("--cover", cover.toFixed(3));
      });
    });
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

/** Page transition: a charcoal panel carrying the next page's name lifts away. */
export function curtain(title: string) {
  if (reducedMotion()) return;
  const root = document.documentElement;
  const el = document.querySelector<HTMLElement>(".curtain-title");
  if (el) el.textContent = title;
  root.removeAttribute("data-curtain");
  void root.offsetWidth;
  root.setAttribute("data-curtain", "");
  window.setTimeout(() => root.removeAttribute("data-curtain"), 1300);
}

/** A bar across the top that fills as you read (case studies). */
export function readingProgress(bar: HTMLElement) {
  if (reducedMotion()) return noop;
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
  };
}

/** Marks the contents link for the section currently in view ([data-spy] nav, links to #ids). */
export function scrollSpy(root: ParentNode = document) {
  const navs = Array.from(root.querySelectorAll<HTMLElement>("[data-spy]"));
  if (!navs.length) return noop;
  const links = navs.flatMap((n) =>
    Array.from(n.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')),
  );
  // "#route--section" (single-page previews) resolves to the section id after "--"
  const idOf = (a: HTMLAnchorElement) =>
    decodeURIComponent(a.hash.slice(1)).split("--").pop() ?? "";
  const scope = root instanceof Document ? root : (root as Element);
  const ids = Array.from(new Set(links.map(idOf)));
  const targets = ids
    .map((id) => scope.querySelector<HTMLElement>(`[id="${id}"]`))
    .filter(Boolean) as HTMLElement[];
  let currentId = "";
  let raf = 0;

  const update = () => {
    raf = 0;
    // the active section is the last one whose top has passed 30% of the viewport
    const line = window.innerHeight * 0.3;
    let current: HTMLElement | undefined;
    for (const t of targets)
      if (t.getBoundingClientRect().top <= line) current = t;
    const id = current?.id ?? "";
    if (id === currentId) return;
    currentId = id;
    links.forEach((a) => {
      const on = id !== "" && idOf(a) === id;
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
      // keep the active item centred in the horizontal (mobile) contents bar, without moving the page
      const bar = on ? a.closest<HTMLElement>("[data-spy='bar']") : null;
      if (bar)
        bar.scrollTo({
          left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2,
          behavior: reducedMotion() ? "auto" : "smooth",
        });
    });
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

/* ------------------------------------------------------------------ */
/* Background ("Warp jump").                                            */
/*                                                                      */
/*  - Top band: subtle signal waveforms with red packets riding them.   */
/*  - Behind everything: layers of stars drifting slowly towards the    */
/*    viewer at different depths. Moving the pointer shifts the field   */
/*    slightly for parallax; clicking empty space triggers a short      */
/*    burst of warp speed centred on the click, which then calms down.  */
/*                                                                      */
/* Fixed on every page. Pauses while the tab is hidden; draws a single  */
/* static frame when the visitor prefers reduced motion.                */
/* ------------------------------------------------------------------ */

/** Visibility of each layer (1 = medium). */
const RIBBON_STRENGTH = 0.45; // how visible the signal lines are (0.7 = original)

/* Signal waveform settings (originals in brackets) */
const LINES = 3; // number of lines (7)
const PACKETS = 0; 
const WAVE_SPEED = 0.0005; // how fast the waves move (0.0011)
const WAVE_HEIGHT = 0.03; // how tall the waves are (0.045)
const PACKET_SPEED = 0.00005; // how fast the red dots travel (0.00008)
const MOUSE_FOLLOW = 0; // how much the lines bend toward the mouse (3)
const WARP_STRENGTH = 1.4; // strong

/** Star field and click-to-warp. Set to true to bring them back. */
const SHOW_STARS = false;

/** Clicks on these never trigger a warp jump. */
const NO_WARP =
  "a, button, input, textarea, select, label, summary, [role='button'], canvas[data-particles], [data-no-warp]";

export function bgField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return noop;
  const reduce = reducedMotion();

  /* ---- state ---- */
  let w = 0;
  let h = 0;
  let starRgb = "28 29 31"; // star colour (charcoal / off-white)
  let lineRgb = "28 29 31"; // signal line colour (charcoal / red)
  let hiRgb = "225 6 0"; // highlighted signal line
  let red = "#e10600";
  let mx = 0; // smoothed pointer position, -0.5 … 0.5
  let my = 0;
  let tmx = 0;
  let tmy = 0;
  let warp = 0; // 0 = cruising, 1 = full warp
  let cx = 0; // warp centre
  let cy = 0;

  type Star = { x: number; y: number; z: number };
  type RibbonPacket = { l: number; x: number; v: number };
  let stars: Star[] = [];
  let ribbonPackets: RibbonPacket[] = [];

  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  const rgba = (rgb: string, a: number) =>
    `rgb(${rgb} / ${Math.max(0, Math.min(1, a)).toFixed(3)})`;

  const readColors = () => {
    starRgb = cssVar("--star-dot") || starRgb;
    lineRgb = cssVar("--field-dot") || lineRgb;
    hiRgb = cssVar("--field-hi") || hiRgb;
    red = cssVar("--field-red") || red;
  };

  const build = () => {
    const small = w < 720;
    stars = Array.from({ length: SHOW_STARS ? (small ? 120 : 240) : 0 }, () => ({
      x: rand(-1, 1),
      y: rand(-1, 1),
      z: rand(0.15, 1),
    }));
    ribbonPackets = Array.from({ length: small ? Math.min(1, PACKETS) : PACKETS }, (_, i) => ({
      l: (i * 2) % LINES,
      x: Math.random(),
      v: 0.7 + Math.random() * 0.6,
    }));
    cx = w / 2;
    cy = h / 2;
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    draw(16);
  };

  /* ---- one frame ---- */
  function draw(dt: number) {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    const t = performance.now();

    /* Stars: drift towards the viewer; streak during a warp jump */
    let k = WARP_STRENGTH;
    warp *= Math.pow(0.96, dt / 16);
    const speed = 0.00004 + warp * 0.004;
    for (const s of stars) {
      if (!reduce) s.z -= dt * speed;
      if (s.z < 0.05) {
        s.z = 1;
        s.x = rand(-1, 1);
        s.y = rand(-1, 1);
      }
      const f = 0.18 / s.z;
      const x = cx + s.x * w * f - (mx * 30) / s.z;
      const y = cy + s.y * h * f - (my * 30) / s.z;
      if (x < -50 || x > w + 50 || y < -50 || y > h + 50) {
        if (warp < 0.05) s.z = 1; // recycle stars that drift off-screen
        continue;
      }
      const a = Math.min(1, (1 - s.z) * 0.9 + 0.1) * 0.5 * k;
      if (warp > 0.05) {
        const f2 = 0.18 / (s.z + warp * 0.05);
        ctx.strokeStyle =
          Math.random() < 0.08 ? red : rgba(starRgb, a + warp * 0.3);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(
          cx + s.x * w * f2 - (mx * 30) / s.z,
          cy + s.y * h * f2 - (my * 30) / s.z,
        );
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.fillStyle = rgba(starRgb, a);
        const size = 0.8 + (1 - s.z) * 1.6;
        ctx.fillRect(x, y, size, size);
      }
    }
    // after a jump, the centre of the field eases back to the middle
    if (warp < 0.02) {
      cx += (w / 2 - cx) * 0.01;
      cy += (h / 2 - cy) * 0.01;
    }

    /* Signal waveforms across the top band */
    k = RIBBON_STRENGTH;
    const small = w < 720;
    const pts = small ? 70 : 140;
    const wc = h * (small ? 0.15 : 0.155);
    const tt = reduce ? 0 : t;
    const yAt = (l: number, x: number): [number, number] => {
      const f = 1 / (1 + (l / (LINES - 1)) * 1.2);
      const ph = tt * WAVE_SPEED + l * 0.6;
      return [
        x * w,
        wc +
          (l - (LINES - 1) / 2) * h * 0.012 * f +
          (Math.sin(x * 7 + ph) * 0.6 +
            Math.sin(x * 13 - ph * 1.3) * 0.25 +
            Math.sin(x * 3 + tt * 0.0004 + mx * MOUSE_FOLLOW) * 0.45) *
            h *
            WAVE_HEIGHT *
            f,
      ];
    };
    for (let l = LINES - 1; l >= 0; l--) {
      const mid = l === Math.floor(LINES / 2); // the highlighted middle line
      ctx.lineWidth = mid ? 2.2 : 1.2;
      ctx.strokeStyle =
        mid
          ? rgba(hiRgb, 0.6 * k)
          : rgba(lineRgb, (0.12 + (1 - l / LINES) * 0.35) * k);
      ctx.beginPath();
      for (let i = 0; i <= pts; i++) {
        const [x, y] = yAt(l, i / pts);
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    for (const p of ribbonPackets) {
      if (!reduce) p.x += dt * PACKET_SPEED * p.v;
      if (p.x > 1.05) p.x = -0.05;
      const [x, y] = yAt(p.l, p.x);
      ctx.globalAlpha = Math.min(1, k);
      const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
      g.addColorStop(0, red);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x - 9, y - 9, 18, 18);
      ctx.fillStyle = red;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  /* ---- wiring ---- */
  readColors();
  resize();
  window.addEventListener("resize", resize);
  const offTheme = onThemeChange(() => {
    readColors();
    draw(0);
  });
  if (reduce) {
    return () => {
      window.removeEventListener("resize", resize);
      offTheme();
    };
  }

  const onMove = (e: PointerEvent) => {
    tmx = e.clientX / Math.max(1, w) - 0.5;
    tmy = e.clientY / Math.max(1, h) - 0.5;
  };
  const onDown = (e: PointerEvent) => {
    if (!SHOW_STARS || e.button !== 0) return;
    if ((e.target as Element | null)?.closest?.(NO_WARP)) return;
    warp = 1;
    cx = e.clientX;
    cy = e.clientY;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });

  let raf = 0;
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(48, now - last);
    last = now;
    if (!document.hidden) {
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      draw(dt);
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    offTheme();
  };
}
