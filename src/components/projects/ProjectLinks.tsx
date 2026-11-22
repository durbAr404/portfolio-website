/**
 * ProjectLinks — the "View on GitHub" and "View demo" buttons for a project.
 *
 * Used on the projects list, the homepage featured cards and each case study.
 * Each button only renders when its link exists in src/content/projects.ts:
 *   - links.repo → "View on GitHub"
 *   - links.demo → "View demo" (commented out in projects.ts until a demo is live)
 */
import { ArrowUpRight, Code } from "@/components/icons";
import type { Project } from "@/content/types";
import styles from "./ProjectLinks.module.css";

export function ProjectLinks({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const { repo, demo } = project.links;
  if (!repo && !demo) return null;
  return (
    <div className={`${styles.links} ${className}`}>
      {demo && (
        <a
          href={demo}
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          View demo <ArrowUpRight size={16} />
          <span className="vh"> for {project.title} (opens in a new tab)</span>
        </a>
      )}
      {repo && (
        <a
          href={repo}
          className="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Code size={16} /> View on GitHub
          <span className="vh"> for {project.title} (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
