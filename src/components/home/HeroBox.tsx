"use client";

/**
 * HeroBox — the charcoal box beside the name on the homepage.
 *
 * The canvas forms each highlight word out of dots (see particleText in
 * src/motion). Underneath, a typewriter line describes what was done for the
 * word currently on screen: when the word changes, the old line is deleted and
 * the new one is typed out, with a blinking red cursor.
 */
import { useEffect, useRef, useState } from "react";
import { particleText } from "@/motion";
import styles from "./Home.module.css";

export type Highlight = { word: string; line: string };

export function HeroBox({ items }: { items: Highlight[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");

  /* Dot-matrix words; reports which word is showing */
  useEffect(() => {
    if (!canvas.current) return;
    return particleText(
      canvas.current,
      items.map((i) => i.word),
      setIndex,
    );
  }, [items]);

  /* Typewriter: delete the previous line, then type the line for the current word.
     The text being typed lives in a ref; state is only updated from timers. */
  const typedRef = useRef("");
  useEffect(() => {
    const target = items[index]?.line ?? "";
    let timer = 0;
    const write = (text: string) => {
      typedRef.current = text;
      setTyped(text);
    };
    // Reduced motion: show the whole line at once, no typing
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = window.setTimeout(() => write(target), 0);
      return () => window.clearTimeout(timer);
    }
    const type = () => {
      const now = typedRef.current;
      if (now.length < target.length) {
        write(target.slice(0, now.length + 1));
        timer = window.setTimeout(type, 28);
      }
    };
    const erase = () => {
      const now = typedRef.current;
      if (now.length) {
        write(now.slice(0, -2));
        timer = window.setTimeout(erase, 12);
      } else {
        timer = window.setTimeout(type, 120);
      }
    };
    timer = window.setTimeout(erase, 0);
    return () => window.clearTimeout(timer);
  }, [index, items]);

  return (
    <figure
      className={`char glow-border ${styles.matrix}`}
      data-reveal="up"
      data-island="herobox"
      style={{ ["--d" as string]: 3 }}
    >
      <canvas
        ref={canvas}
        className={styles.canvas}
        aria-hidden="true"
        data-particles=""
      />
      <figcaption className={styles.matrixCaption}>
        {/* Screen readers get the full list once, instead of a line that keeps retyping */}
        <span className="vh">
          Highlights: {items.map((i) => i.line).join(". ")}.
        </span>
        <span aria-hidden="true" className={styles.typeLine}>
          {typed}
          <span className={styles.typeCursor} />
        </span>
      </figcaption>
    </figure>
  );
}
