/**
 * Shared page header: eyebrow label, page title (the page's only h1) and intro text.
 */
import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className={styles.header}>
      <div className="wrap grid">
        <p className={`eyebrow ${styles.label}`} data-reveal="up">
          {eyebrow}
        </p>
        <div className={styles.body}>
          <h1 className={styles.title} data-reveal="words">
            {title}
          </h1>
          {lede && (
            <p
              className="lede"
              data-reveal="up"
              style={{ ["--d" as string]: 3 }}
            >
              {lede}
            </p>
          )}
          {children}
        </div>
      </div>
    </header>
  );
}
