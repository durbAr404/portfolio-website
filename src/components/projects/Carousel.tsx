"use client";

/**
 * Screenshot carousel for case studies: previous/next buttons, dot navigation,
 * keyboard arrows and swipe on touch screens.
 */
import Image from "next/image";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import styles from "./Carousel.module.css";

export type Slide = { src: string | null; caption: string };

/** Screenshot carousel: slides glide horizontally; buttons, dots, arrow keys and swipe. */
export function Carousel({
  slides,
  title,
}: {
  slides: Slide[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const start = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback(
    (n: number) => setIndex(((n % count) + count) % count),
    [count],
  );

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  if (!count) return null;

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      onKeyDown={onKey}
      data-island="carousel"
    >
      <div
        className={styles.viewport}
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (start.current = null)}
      >
        <div
          className={styles.track}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s, i) => (
            <div
              key={i}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${s.caption}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <figure className={styles.frame}>
                {s.src ? (
                  <Image
                    src={s.src}
                    alt={s.caption}
                    fill
                    sizes="(min-width: 64rem) 60vw, 100vw"
                    className={styles.img}
                    draggable={false}
                  />
                ) : (
                  <div className={styles.placeholder}>
                    <svg
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="1" />
                      <circle cx="9" cy="10" r="2" />
                      <path d="m21 16-5-5-9 9" />
                    </svg>
                    <span>Screenshot coming soon</span>
                  </div>
                )}
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <p className={styles.caption} id={`${id}-cap`} aria-live="polite">
          <span className={styles.count}>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          {slides[index]?.caption}
        </p>
        <div className={styles.nav}>
          <div className={styles.dots}>
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                className={styles.dot}
                aria-label={`Show screenshot ${i + 1}: ${s.caption}`}
                aria-current={i === index || undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.btn}
            onClick={() => go(index - 1)}
            aria-label="Previous screenshot"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className={styles.btn}
            onClick={() => go(index + 1)}
            aria-label="Next screenshot"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
