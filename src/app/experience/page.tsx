/**
 * Experience page (/experience): roles grouped as Technical, Leadership, Work
 * and Volunteering. All entries come from src/content/experience.ts.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import p from "@/components/ui/Pages.module.css";
import { experience, experienceGroups } from "@/content/experience";
import styles from "./Experience.module.css";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "AI workflow automation and AI research internships, capstone team leadership, customer-facing work and volunteering.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  const groups = experienceGroups
    .map((g) => ({
      ...g,
      entries: experience.filter((e) => e.kind === g.kind),
    }))
    .filter((g) => g.entries.length);

  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve worked, and <em>what</em> I took from it.
          </>
        }
        lede="Technical internships and leadership first, then the customer-facing work and volunteering that taught me how to work with people, under pressure, in any environment."
      >
        <nav aria-label="Experience sections" className={styles.jump}>
          {groups.map((g) => (
            <a key={g.kind} href={`#${g.kind}-h`} className={styles.jumpLink}>
              {g.title}
              <span>{String(g.entries.length).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="wrap">
        {/* One section per group (Technical, Leadership, Work, Volunteering) */}
        {groups.map((g, gi) => (
          <section
            key={g.kind}
            className={p.block}
            aria-labelledby={`${g.kind}-h`}
          >
            <div className={p.blockHead}>
              <p className="eyebrow">
                <b>{String(gi + 1).padStart(2, "0")}</b> {g.entries.length}{" "}
                {g.entries.length === 1 ? "role" : "roles"}
              </p>
              <h2
                id={`${g.kind}-h`}
                className={`${p.blockTitle} ${styles.groupTitle}`}
                data-reveal="words"
              >
                {g.title}
              </h2>
            </div>
            <div className={p.blockBody}>
              {g.intro && (
                <p className={`${p.note} ${styles.intro}`} data-reveal="up">
                  {g.intro}
                </p>
              )}
              {/* Roles in the order set in src/content/experience.ts */}
              <ol role="list" className={styles.list}>
                {g.entries.map((e) => (
                  <li
                    key={e.id}
                    className={`${styles.entry} ${e.compact ? styles.compact : ""}`}
                    data-reveal="up"
                  >
                    <div className={styles.when}>
                      {e.period && (
                        <span className={styles.period}>{e.period}</span>
                      )}
                      {e.nature && (
                        <span className={styles.nature}>{e.nature}</span>
                      )}
                    </div>
                    <div className={styles.what}>
                      <h3>{e.role}</h3>
                      <p className={styles.org}>{e.organisation}</p>
                      {e.summary && (
                        <p className={styles.summary}>{e.summary}</p>
                      )}
                      {e.roles && (
                        <ul role="list" className={styles.roles}>
                          {e.roles.map((r) => (
                            <li key={r.title} className={styles.role}>
                              <div className={styles.roleHead}>
                                <h4>{r.title}</h4>
                                <span className={styles.rolePeriod}>
                                  {r.period}
                                </span>
                              </div>
                              {r.points && (
                                <ul className={styles.rolePoints}>
                                  {r.points.map((pt) => (
                                    <li key={pt}>{pt}</li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                      {e.points.length > 0 && (
                        <ul className={styles.points}>
                          {e.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}
                      {e.skills && (
                        <ul role="list" className="chips" aria-label="Skills">
                          {e.skills.map((s) => (
                            <li key={s} className="chip">
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                      {e.related && (
                        <Link
                          href={e.related.href}
                          className="link link-accent"
                        >
                          {e.related.label} →
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
