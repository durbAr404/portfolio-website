/**
 * Case study page (/projects/[slug]): one page per project in
 * src/content/projects.ts, pre-rendered at build time with generateStaticParams.
 */
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingProgress } from "@/components/Motion";
import { Blocks } from "@/components/projects/Blocks";
import { Carousel, type Slide } from "@/components/projects/Carousel";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { getProject, projects } from "@/content/projects";
import type { Project, ProjectBlock } from "@/content/types";
import styles from "./CaseStudy.module.css";

export const dynamicParams = false;

const EXTENSIONS = ["png", "jpg", "jpeg", "webp"];

/** Screenshots live in public/projects/<slug>/; a missing file becomes a placeholder slide. */
function slidesFor(p: Project): Slide[] {
  return p.gallery.map((g) => {
    for (const ext of EXTENSIONS) {
      const rel = `/projects/${p.slug}/${g.file}.${ext}`;
      if (fs.existsSync(path.join(process.cwd(), "public", rel)))
        return { src: rel, caption: g.caption };
    }
    return { src: null, caption: g.caption };
  });
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary },
  };
}

export default async function CaseStudy({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[i - 1];
  const next = projects[i + 1];
  const slides = slidesFor(p);
  const SHOTS = { id: "screenshots", title: "Screenshots", blocks: null };
  // Screenshots go straight after the overview
  const toc: { id: string; title: string; blocks: ProjectBlock[] | null }[] =
    slides.length
      ? [p.sections[0]!, SHOTS, ...p.sections.slice(1)]
      : p.sections;
  const glance = [
    ["Context", p.glance.context],
    ["My role", p.glance.role],
    ["Status", p.glance.status],
  ];

  return (
    <article>
      <ReadingProgress className={styles.progress} />

      {/* Case study header: title, summary, facts and links */}
      <header className={`char ${styles.hero}`}>
        <div className="wrap grid">
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/projects" className="link">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{p.number}</span>
          </nav>
          <p className={styles.num} data-reveal="up">
            {p.number}
          </p>
          <div className={styles.heroBody}>
            <p className={styles.cat}>{p.category}</p>
            <h1 className={styles.title} data-reveal="words">
              {p.title}
            </h1>
            <p
              className={styles.summary}
              data-reveal="up"
              style={{ ["--d" as string]: 3 }}
            >
              {p.summary}
            </p>
            {/* GitHub / demo buttons (shown when links exist in projects.ts) */}
            <ProjectLinks project={p} className={styles.links} />
          </div>
          <dl
            className={styles.glance}
            aria-label="Project at a glance"
            data-reveal="stagger"
          >
            {glance.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
            <div>
              <dt>Key technologies</dt>
              <dd>{p.stack.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className={`wrap grid ${styles.body}`}>
        {/* Sidebar: table of contents with scroll spy */}
        <aside className={styles.side}>
          <nav aria-label="On this page" className={styles.toc} data-spy>
            <p className={styles.tocLabel}>On this page</p>
            <ol role="list">
              {toc.map((s, n) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span>{String(n + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className={styles.content}>
          <nav
            aria-label="On this page (sections)"
            className={styles.bar}
            data-spy="bar"
          >
            <ol role="list">
              {toc.map((s, n) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span>{String(n + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {toc.map((s, n) => (
            <section
              key={s.id}
              id={s.id}
              className={styles.section}
              aria-labelledby={`${s.id}-h`}
              data-reveal="up"
            >
              <h2 id={`${s.id}-h`} className={styles.sectionTitle}>
                <span>{String(n + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.blocks ? (
                <Blocks blocks={s.blocks} />
              ) : (
                <Carousel slides={slides} title={p.title} />
              )}
            </section>
          ))}

          <nav aria-label="More projects" className={styles.pager}>
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className={styles.pagerLink}
              >
                <span>← Previous</span>
                {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className={`${styles.pagerLink} ${styles.next}`}
              >
                <span>Next →</span>
                {next.title}
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
