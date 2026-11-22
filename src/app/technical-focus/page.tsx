
/**
 * Technical Focus page (/technical-focus): seven areas of focus,
 * displayed as an accordion with project and experience evidence.
 */
import type { Metadata } from "next";
import { FocusAccordion } from "@/components/FocusAccordion";
import { PageHeader } from "@/components/ui/PageHeader";
import { focusAreas } from "@/content/technical-focus";
import styles from "./Focus.module.css";

export const metadata: Metadata = {
  title: "Technical Focus",
  description:
    "Explore my work in AI applications, RAG, automation, backend engineering, full-stack development, testing and computer vision.",
  alternates: { canonical: "/technical-focus" },
};

export default function TechnicalFocusPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical focus"
        title={
          <>
            More than code. It&apos;s how systems work.
          </>
        }
      >
        <p className={styles.count} data-reveal="up">
          <span className={styles.countNum}>{focusAreas.length}</span>
          <span>
            areas of technical focus, connected to projects and experience.
          </span>
        </p>
      </PageHeader>

      <div className={`wrap ${styles.body}`}>
        <FocusAccordion areas={focusAreas} />
      </div>
    </>
  );
}
