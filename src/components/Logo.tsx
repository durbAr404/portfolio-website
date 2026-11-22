"use client";

/**
 * The site logo shown in the header (image: public/logo.svg).
 *
 * Hover effect: while the pointer is over the logo link (or it has keyboard
 * focus), the logo turns slowly and continuously. When the pointer leaves, it
 * finishes the turn smoothly and comes to rest upright again.
 * People who turn off animations in their device settings see a still logo.
 */
import Image from "next/image";
import { useEffect, useRef } from "react";

/** Time for one full turn while hovered (ms). Higher = slower. */
const TURN_MS = 8000;
/** Time to glide back to upright after the pointer leaves (ms). */
const SETTLE_MS = 700;

export function LogoMark({ size = 34 }: { size?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let angle = 0; // current rotation in degrees
    let mode: "idle" | "spin" | "settle" = "idle";
    let raf = 0;
    let last = 0; // time of the previous frame while spinning
    let from = 0; // settle: start angle
    let start = 0; // settle: start time

    // Starts fast, slows gently into place
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const frame = (now: number) => {
      if (mode === "spin") {
        angle = (angle + ((now - last) * 360) / TURN_MS) % 360;
        last = now;
      } else if (mode === "settle") {
        const t = Math.min((now - start) / SETTLE_MS, 1);
        // Keep turning forward until the next full turn (360° = upright)
        angle = from + (360 - from) * easeOut(t);
        if (t === 1) {
          angle = 0;
          mode = "idle";
        }
      }
      el.style.transform = `rotate(${angle}deg)`;
      if (mode !== "idle") raf = requestAnimationFrame(frame);
    };

    const startSpin = () => {
      cancelAnimationFrame(raf);
      mode = "spin";
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stopSpin = () => {
      if (mode !== "spin") return;
      cancelAnimationFrame(raf);
      if (angle === 0) {
        mode = "idle";
        return;
      }
      mode = "settle";
      from = angle;
      start = performance.now();
      raf = requestAnimationFrame(frame);
    };

    // Listen on the surrounding link, so the whole clickable area triggers it
    const target: HTMLElement = el.closest("a") ?? el;
    target.addEventListener("pointerenter", startSpin);
    target.addEventListener("pointerleave", stopSpin);
    target.addEventListener("focus", startSpin);
    target.addEventListener("blur", stopSpin);

    return () => {
      cancelAnimationFrame(raf);
      target.removeEventListener("pointerenter", startSpin);
      target.removeEventListener("pointerleave", stopSpin);
      target.removeEventListener("focus", startSpin);
      target.removeEventListener("blur", stopSpin);
    };
  }, []);

  return (
    <span ref={ref} style={{ display: "inline-flex", willChange: "transform" }}>
      <Image
        src="/logo.svg"
        alt=""
        width={size}
        height={size}
        className="logo-mark"
        priority
      />
    </span>
  );
}