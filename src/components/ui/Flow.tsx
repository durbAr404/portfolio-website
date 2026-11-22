import styles from "./Flow.module.css";

type Step = string | { label: string; detail?: string };

/**
 * A system drawn as numbered stages joined by connectors.
 * "row" lays stages left-to-right (wrapping); "column" stacks them with a spine.
 */
export function Flow({
  steps,
  caption,
  layout = "row",
}: {
  steps: Step[];
  caption?: string;
  layout?: "row" | "column";
}) {
  return (
    <figure
      className={`${styles.figure} ${layout === "column" ? styles.column : styles.row}`}
    >
      <ol role="list" className={styles.flow} data-reveal="stagger">
        {steps.map((s, i) => {
          const step = typeof s === "string" ? { label: s } : s;
          return (
            <li key={step.label} className={styles.step}>
              <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.text}>
                <span className={styles.label}>{step.label}</span>
                {step.detail && (
                  <span className={styles.detail}>{step.detail}</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
