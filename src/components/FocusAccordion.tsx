"use client";

/**
 * Accordion for the Technical Focus areas. Every area starts closed; each opens
 * to show what was done in practice, what is being learned and links to the evidence.
 * Uses real buttons with aria-expanded so it works with keyboard and screen readers.
 */
import Link from "next/link";
import { useEffect, useId, useState, type CSSProperties } from "react";
import { Arrow, Plus } from "@/components/icons";
import type { FocusArea } from "@/content/types";
import styles from "./FocusAccordion.module.css";

/**
 * Focus areas as an accordion: a short row with a + per area; several can be open at once.
 * A #slug in the URL (e.g. from evidence links elsewhere) opens and scrolls to that area.
 */
export function FocusAccordion({ areas }: { areas: FocusArea[] }) {
  const base = useId();
  // Every area starts closed; it opens only when clicked (or linked to by #slug)
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    const sync = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1))
        .split("--")
        .pop();
      const i = areas.findIndex((a) => a.slug === slug);
      if (i < 0) return;
      setOpen((prev) => new Set(prev).add(i));
      requestAnimationFrame(() =>
        document
          .getElementById(areas[i]!.slug)
          ?.scrollIntoView({ block: "start" }),
      );
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [areas]);

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (prev.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul role="list" className={styles.list} data-island="focus">
      {areas.map((area, i) => {
        const isOpen = open.has(i);
        const panelId = `${base}-panel-${i}`;
        return (
          <li
            key={area.slug}
            id={area.slug}
            className={styles.item}
            data-open={isOpen || undefined}
            data-reveal="up"
            style={{ "--d": Math.min(i, 4) * 0.6 } as CSSProperties}
          >
            <h3 className={styles.itemHead}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span className={styles.num}>{area.number}</span>
                <span className={styles.title}>{area.title}</span>
                <span
                  className={`${styles.icon} glow-border`}
                  aria-hidden="true"
                >
                  <Plus size={20} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={styles.panel}
              role="region"
              aria-label={area.title}
              inert={!isOpen}
            >
              <div className={styles.panelInner}>
                <p className={styles.summary}>{area.summary}</p>
                <Detail area={area} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Detail({ area }: { area: FocusArea }) {
  return (
    <div className={styles.detail}>
      <div className={styles.cols}>
        <div>
          <h4 className={styles.colTitle}>In practice</h4>
          <ul role="list" className={styles.practice}>
            {area.practice.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        {area.learning && area.learning.length > 0 && (
          <div>
            <h4 className={styles.colTitle}>Currently learning</h4>
            <ul role="list" className={styles.learning}>
              {area.learning.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={styles.metaRow}>
        <h4 className={styles.colTitle}>Technologies</h4>
        <ul role="list" className="chips">
          {area.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.metaRow}>
        <h4 className={styles.colTitle}>Evidence</h4>
        <ul role="list" className={styles.evidence}>
          {area.evidence.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className={styles.evidenceBox}>
                <span>{e.label}</span>
                <Arrow size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
