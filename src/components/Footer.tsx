/**
 * Site footer: contact call to action, resume and profile links, and navigation.
 */
import Link from "next/link";
import { mailtoHref, navigation, site } from "@/content/site";
import styles from "./Footer.module.css";
import { ArrowUpRight } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
  const elsewhere = [
    site.resume.available && { label: "Resume", href: site.resume.href },
    site.linkedin && { label: "LinkedIn", href: site.linkedin },
    site.github && { label: "GitHub", href: site.github },
    site.email && { label: "Email", href: mailtoHref! },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className={`char site-footer ${styles.footer}`}>
      <div className="wrap">
        <div className={`grid ${styles.top}`}>
          <div className={styles.lead}>
            <p className={styles.statement} data-reveal="up">
              Seeking junior roles in AI and software engineering
            </p>
            <p className={styles.sub}>
              {site.name} · {site.role}
            </p>
            <Link href="/contact" className={styles.cta}>
              Start a conversation <span aria-hidden="true">→</span>
            </Link>
          </div>
          <nav className={styles.col} aria-label="Footer">
            <h2 className={styles.colHead}>Pages</h2>
            <ul role="list" className={styles.twoCol}>
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={styles.footLink}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {elsewhere.length > 0 && (
            <div className={styles.col}>
              <h2 className={styles.colHead}>Elsewhere</h2>
              <ul role="list" className={styles.list}>
                {elsewhere.map((e) => (
                  <li key={e.label}>
                    <a
                      href={e.href}
                      className={styles.footLink}
                      {...(e.href.startsWith("mailto")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {e.label}
                      <ArrowUpRight size={13} className={styles.ext} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className={styles.bottom}>
          <span>
            © {year} {site.name}
          </span>
          <span>
            {/* Designed and built from scratch */}
            {site.repository && (
              <>
                {" · "}
                <a
                  href={site.repository}
                  className={styles.footLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source
                </a>
              </>
            )}
            {commit ? ` · ${commit}` : ""}
          </span>
          <a href="#main" className={styles.footLink}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
