"use client";

/**
 * Interactive terminal on the homepage. Visitors type commands (help, whoami,
 * skills, projects, contact…) and get answers taken from the site content.
 */
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import styles from "./Terminal.module.css";

export type TerminalData = {
  name: string;
  role: string;
  status: string;
  about: string[];
  skills: { group: string; items: string[] }[];
  projects: { title: string; category: string; href: string }[];
  experience: { role: string; org: string; period?: string }[];
  contact: { label: string; value: string; href: string }[];
  pages: { name: string; href: string }[];
  resume: string | null;
};

type Line = {
  id: number;
  kind: "cmd" | "out" | "head" | "muted" | "err" | "accent" | "link" | "row";
  text: string;
  href?: string;
  /** Second column for "row" lines (command → description), kept aligned on any width. */
  desc?: string;
};

const COMMANDS: [string, string][] = [
  ["help", "list every command"],
  ["whoami", "who I am, in a few lines"],
  ["skills", "my toolkit, grouped"],
  ["projects", "featured and other work"],
  ["experience", "where I've worked"],
  ["contact", "email, LinkedIn and GitHub"],
  ["resume", "open my resume (PDF)"],
  ["open <n>", "open project number n"],
  ["ls", "list the pages on this site"],
  ["cd <page>", "go to a page, e.g. cd about"],
  ["theme", "switch light / dark (or theme dark)"],
  ["hire", "the shortest path to an interview"],
  ["clear", "clear the screen"],
];

const QUICK = ["help", "whoami", "skills", "projects", "hire"];

let uid = 0;
const line = (kind: Line["kind"], text: string, href?: string): Line => ({
  id: uid++,
  kind,
  text,
  href,
});
const row = (text: string, desc: string, href?: string): Line => ({
  id: uid++,
  kind: "row",
  text,
  desc,
  href,
});

export function Terminal({ data }: { data: TerminalData }) {
  const router = useRouter();
  const inputId = useId();
  const [lines, setLines] = useState<Line[]>(() => [
    line("muted", `${data.name.toLowerCase().replace(/\s+/g, "-")} · zsh`),
    line("muted", "Type a command, or tap one below. Try `help`."),
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const [busy, setBusy] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  const print = useCallback(
    (...l: Line[]) => setLines((prev) => [...prev, ...l]),
    [],
  );

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      const echo = line("cmd", cmd);
      if (!cmd) return print(echo);
      const [name = "", ...args] = cmd.split(/\s+/);
      const arg = args.join(" ").toLowerCase();
      const key = name.toLowerCase();
      const res: Line[] = [echo];

      switch (key) {
        case "help":
          res.push(line("head", "Available commands"));
          COMMANDS.forEach(([c, d]) => res.push(row(c, d)));
          break;
        case "whoami":
          res.push(line("accent", `${data.name} — ${data.role}`));
          data.about.forEach((t) => res.push(line("out", t)));
          res.push(line("muted", data.status));
          break;
        case "skills":
          data.skills.forEach((g) => {
            res.push(line("head", g.group));
            res.push(line("out", `  ${g.items.join(" · ")}`));
          });
          break;
        case "projects":
          data.projects.forEach((p, i) =>
            res.push(
              line("link", `[${i + 1}] ${p.title} — ${p.category}`, p.href),
            ),
          );
          res.push(line("muted", "Type `open 1` to read a case study."));
          break;
        case "open": {
          const n = Number(arg);
          const p = data.projects[n - 1];
          if (!p) {
            res.push(
              line("err", `open: no project ${arg || "?"}. Try \`projects\`.`),
            );
            break;
          }
          res.push(line("out", `Opening ${p.title}…`));
          window.setTimeout(() => router.push(p.href), 500);
          break;
        }
        case "experience":
          data.experience.forEach((e) =>
            res.push(
              line(
                "out",
                `${e.role} · ${e.org}${e.period ? `  (${e.period})` : ""}`,
              ),
            ),
          );
          res.push(
            line("link", "Full experience → /experience", "/experience"),
          );
          break;
        case "contact":
          data.contact.forEach((c) => res.push(row(c.label, c.value, c.href)));
          break;
        case "resume":
        case "cv":
          if (data.resume) {
            res.push(line("out", "Opening resume in a new tab…"));
            window.open(data.resume, "_blank", "noopener,noreferrer");
          } else res.push(line("err", "resume: not available yet"));
          break;
        case "ls":
          res.push(line("out", data.pages.map((p) => p.name).join("   ")));
          break;
        case "cd": {
          const target = data.pages.find(
            (p) => p.name === arg.replace(/^\/+/, "") || p.href === arg,
          );
          if (!arg || arg === "~" || arg === "home" || arg === "/") {
            res.push(line("muted", "You're already home."));
          } else if (target) {
            res.push(line("out", `→ ${target.href}`));
            window.setTimeout(() => router.push(target.href), 400);
          } else res.push(line("err", `cd: no such page: ${arg}. Try \`ls\`.`));
          break;
        }
        case "theme": {
          const now = document.documentElement.dataset.theme;
          const next =
            arg === "dark" || arg === "light"
              ? arg
              : now === "dark"
                ? "light"
                : "dark";
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("theme", next);
          } catch {
            /* private mode */
          }
          res.push(line("out", `Theme set to ${next}.`));
          break;
        }
        case "hire":
          res.push(line("accent", "Great choice."));
          res.push(line("out", "Taking you to the contact page…"));
          window.setTimeout(() => router.push("/contact"), 900);
          break;
        case "sudo":
          res.push(
            line("err", "sudo: permission denied. `hire` works without it."),
          );
          break;
        case "echo":
          res.push(line("out", args.join(" ")));
          break;
        case "date":
          res.push(line("out", new Date().toString()));
          break;
        case "clear":
          setLines([]);
          return;
        default:
          res.push(
            line(
              "err",
              `command not found: ${name}. Type \`help\` for the list.`,
            ),
          );
      }
      print(...res);
    },
    [data, print, router],
  );

  // Type `help` once, the first time the terminal scrolls into view
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting || started.current) return;
        started.current = true;
        io.disconnect();
        if (reduce) return run("help");
        setBusy(true);
        const word = "help";
        let i = 0;
        const t = window.setInterval(() => {
          i++;
          setValue(word.slice(0, i));
          if (i >= word.length) {
            window.clearInterval(t);
            window.setTimeout(() => {
              setValue("");
              setBusy(false);
              run(word);
            }, 300);
          }
        }, 110);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  // keep the newest output in view (inside the terminal only)
  useEffect(() => {
    const el = out.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (cmd: string) => {
    run(cmd);
    if (cmd.trim()) setHistory((h) => [...h, cmd.trim()]);
    setCursor(-1);
    setValue("");
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor < 0 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor < 0) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next] ?? "");
      }
    } else if (e.key === "Tab") {
      const v = value.trim().toLowerCase();
      if (!v) return;
      const match = COMMANDS.map(([c]) => c.split(" ")[0]!).find((c) =>
        c.startsWith(v),
      );
      if (match) {
        e.preventDefault();
        setValue(match + (match === "open" || match === "cd" ? " " : ""));
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div
      ref={root}
      className={styles.terminal}
      data-island="terminal"
      onClick={(e) => {
        // focus the prompt when clicking empty space, not when selecting text or links
        if ((e.target as HTMLElement).closest("a, button")) return;
        if (window.getSelection()?.toString()) return;
        input.current?.focus({ preventScroll: true });
      }}
    >
      <div className={styles.bar}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <p>sudipta@portfolio: ~</p>
      </div>
      <div
        ref={out}
        className={styles.output}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((l) =>
          l.kind === "cmd" ? (
            <p key={l.id} className={styles.cmd}>
              <span className={styles.ps1} aria-hidden="true">
                ❯
              </span>{" "}
              {l.text}
            </p>
          ) : l.kind === "row" ? (
            <p key={l.id} className={styles.row}>
              <span className={styles.rowKey}>{l.text}</span>
              {l.href ? (
                <a
                  href={l.href}
                  className={styles.link}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {l.desc}
                </a>
              ) : (
                <span>{l.desc}</span>
              )}
            </p>
          ) : l.href ? (
            <p key={l.id} className={styles.out}>
              <a
                href={l.href}
                className={styles.link}
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={(e) => {
                  if (l.href?.startsWith("/")) {
                    e.preventDefault();
                    router.push(l.href);
                  }
                }}
              >
                {l.text}
              </a>
            </p>
          ) : (
            <p key={l.id} className={styles[l.kind]}>
              {l.text}
            </p>
          ),
        )}
        <div className={styles.prompt}>
          <label htmlFor={inputId} className={styles.ps1}>
            ❯<span className="vh">Terminal command</span>
          </label>
          <input
            ref={input}
            id={inputId}
            className={styles.input}
            value={value}
            readOnly={busy}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="type a command"
          />
        </div>
      </div>
      <div className={styles.quick} aria-label="Quick commands">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            className={styles.chip}
            onClick={() => submit(q)}
            disabled={busy}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
