import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

/** Editorial section heading: label in the left columns, title and lede to the right. */
export function SectionHead({
  index,
  label,
  title,
  lede,
  action,
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <header className={`grid ${styles.head}`}>
      <p className={`eyebrow ${styles.label}`} data-reveal="up">
        <b>{index}</b> {label}
      </p>
      <div className={styles.body}>
        <h2 id={id} className={styles.title} data-reveal="words">
          {title}
        </h2>
        {lede && (
          <p className="lede" data-reveal="up" style={{ ["--d" as string]: 2 }}>
            {lede}
          </p>
        )}
      </div>
      {action && (
        <div
          className={styles.action}
          data-reveal="up"
          style={{ ["--d" as string]: 3 }}
        >
          {action}
        </div>
      )}
    </header>
  );
}
