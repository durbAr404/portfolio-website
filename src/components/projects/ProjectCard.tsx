/**
 * Project card for the Projects page: summary, stack tags, GitHub/demo buttons
 * and a link to the full case study.
 */
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { Flow } from "@/components/ui/Flow";
import type { Project } from "@/content/types";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./ProjectCard.module.css";

/** A project as an editorial row: number, story, and a simplified system flow. */
export function ProjectCard({
  project,
  headingLevel: H = "h2",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className={styles.row}>
      <span className={styles.num}>{project.number}</span>
      <div className={styles.main}>
        <p className={styles.cat}>{project.category}</p>
        <H className={styles.title}>
          <Link href={`/projects/${project.slug}`} className={styles.link}>
            {project.title}
          </Link>
        </H>
        <p className={styles.summary}>{project.summary}</p>
        <p className={styles.role}>{project.contribution}</p>
        <ul role="list" className="chips" aria-label="Main technologies">
          {project.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <div className={styles.foot}>
          <ProjectLinks project={project} />
          <span className={styles.more} aria-hidden="true">
            Case study <Arrow size={16} />
          </span>
        </div>
      </div>
      <div className={styles.flow}>
        <Flow steps={project.schematic} layout="column" />
      </div>
    </article>
  );
}
