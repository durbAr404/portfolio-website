"use client";

/**
 * HeroBox — the "Highlights" box beside the name on the homepage.
 *
 * Shows one highlight at a time: a short word, large and centred, with a red
 * light sweeping through its letters, and below it a sentence describing what
 * was done. It moves to the next highlight on its own
 * (SLIDE_MS per item, shown by the red progress bar), and visitors can step
 * through with the arrow buttons, the dots, the keyboard arrow keys or a swipe.
 *
 * Reading comfort:
 *   - Auto-advance pauses while the pointer is over the box or anything in it
 *     has keyboard focus, so nobody loses a sentence halfway through.
 *   - People who turn off animations get no auto-advance and no fades; they
 *     use the arrows.
 *   - Screen readers only hear a change after the visitor uses the controls,
 *     never on the automatic timer.
 */
import {
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Arrow } from "@/components/icons";
import styles from "./HeroBox.module.css";

export type Highlight = { word: string; line: string };

/** How long each highlight stays before moving on (ms). Higher = longer. */
const SLIDE_MS = 7000;

/** Minimum swipe distance on touch screens (px). */
const SWIPE_PX = 40;

const pad = (n: number) => String(n).padStart(2, "0");

export function HeroBox({ items }: { items: Highlight[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Becomes true once the visitor uses a control; only then are changes announced
  const [userMoved, setUserMoved] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);

  const count = items.length;
  if (count === 0) return null;
  const item = items[index]!;

  /* Move to any highlight, wrapping around at both ends */
  const go = (to: number, byUser: boolean) => {
    setIndex(((to % count) + count) % count);
    if (byUser) setUserMoved(true);
  };
  const prev = () => go(index - 1, true);
  const next = () => go(index + 1, true);

  /* Keyboard: left/right arrow keys while focus is inside the box */
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  /* Touch: swipe left for next, right for previous */
  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") setTouchX(e.clientX);
  };
  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    if (touchX === null) return;
    const dx = e.clientX - touchX;
    setTouchX(null);
    if (Math.abs(dx) >= SWIPE_PX) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <figure
      className={`char glow-border ${styles.box}`}
      data-reveal="up"
      style={
        {
          "--d": 3,
          "--slide": `${SLIDE_MS}ms`,
        } as CSSProperties
      }
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node))
          setPaused(false);
      }}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {/* ── Title row: "Highlights" and the position counter ── */}
      <div className={styles.head}>
        <span className={styles.title}>Highlights</span>
        <span className={styles.count} aria-hidden="true">
          {pad(index + 1)} / {pad(count)}
        </span>
      </div>

      {/* ── The current highlight. "key" restarts the fade-in on every change ──
           The word sits centred in the main area, with a red light sweeping
           through its letters; the description has its own strip below it. */}
      <div
        key={index}
        className={styles.slide}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${count}`}
        aria-live={userMoved ? "polite" : "off"}
        aria-atomic="true"
      >
        <div className={styles.stage}>
          <p className={styles.word}>{item.word}</p>
        </div>
        <p className={styles.line}>{item.line}</p>
      </div>

      {/* ── Controls: previous, one dot per highlight, next ── */}
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={prev}
          aria-label="Previous highlight"
        >
          <Arrow size={18} className={styles.flip} />
        </button>

        <div className={styles.dots}>
          {items.map((it, i) => (
            <button
              key={`${it.word}-${i}`}
              type="button"
              className={styles.dot}
              onClick={() => go(i, true)}
              aria-label={`Show highlight ${i + 1}: ${it.word}`}
              aria-current={i === index ? "true" : undefined}
            >
              {/* The current dot fills up in red; when it is full, the next
                  highlight shows. Pausing the box pauses this bar too. */}
              {i === index && (
                <span
                  key={index}
                  className={styles.progress}
                  data-paused={paused || undefined}
                  onAnimationEnd={() => go(index + 1, false)}
                />
              )}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.arrow}
          onClick={next}
          aria-label="Next highlight"
        >
          <Arrow size={18} />
        </button>
      </div>
    </figure>
  );
}