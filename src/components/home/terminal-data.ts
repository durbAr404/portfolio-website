import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { mailtoHref, navigation, site } from "@/content/site";
import type { TerminalData } from "./Terminal";

/** Everything the homepage terminal can print, built from the typed content. */
export function terminalData(): TerminalData {
  return {
    name: site.name,
    role: site.role,
    status: site.availability ?? "",
    about: [
      "I build AI applications end to end: retrieval, LLM integration,",
      "the APIs and data models behind them, and the tests that prove they work.",
    ],
    skills: [
      {
        group: "AI engineering",
        items: [
          "RAG",
          "Hybrid retrieval",
          "Reranking",
          "Grounding & citation validation",
          "LLM agents",
          "Prompt architecture",
        ],
      },
      {
        group: "Backend & data",
        items: [
          "Python",
          "FastAPI",
          "SQLAlchemy",
          "REST APIs",
          "Prisma",
          "SQLite",
          "Qdrant",
          "JWT auth",
        ],
      },
      {
        group: "Frontend",
        items: ["TypeScript", "JavaScript", "React", "Next.js"],
      },
      {
        group: "Automation, testing & delivery",
        items: [
          "n8n",
          "Docker",
          "Playwright",
          "JMeter",
          "Lighthouse",
          "GitHub Actions",
          "Git",
        ],
      },
    ],
    projects: projects.map((p) => ({
      title: p.title,
      category: p.category,
      href: `/projects/${p.slug}`,
    })),
    experience: experience
      .filter((e) => e.kind === "technical" || e.kind === "leadership")
      .map((e) => ({ role: e.role, org: e.organisation, period: e.period })),
    contact: [
      site.email && {
        label: "Email",
        value: site.email,
        href: mailtoHref!,
      },
      site.linkedin && {
        label: "LinkedIn",
        value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
        href: site.linkedin,
      },
      site.github && {
        label: "GitHub",
        value: site.github.replace(/^https?:\/\//, ""),
        href: site.github,
      },
    ].filter(Boolean) as TerminalData["contact"],
    pages: navigation
      .filter((n) => n.href !== "/")
      .map((n) => ({ name: n.href.slice(1), href: n.href })),
    resume: site.resume.available ? site.resume.href : null,
  };
}
