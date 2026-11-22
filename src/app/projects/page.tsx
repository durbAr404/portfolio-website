/**
 * Projects page (/projects): every project as a card, with GitHub (and later demo) buttons.
 */
import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "./Projects.module.css";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies in AI application development, retrieval-augmented generation, full-stack web development and computer vision.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Projects · ${projects.length}`}
        title={
          <>
            From Problem to Implementation.
          </>
        }
        lede="Explore the problems I set out to solve, how I approached them, the technologies and decisions behind each solution, and what I learned along the way."
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className={styles.list} data-reveal="stagger">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </>
  );
}
