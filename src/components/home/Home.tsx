/**
 * Homepage: hero, highlight box, strip, featured projects, journey cards,
 * approach statement, terminal and call to action. The copy for each section is
 * defined near the top of this file or in src/content.
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { ResumeLink } from "@/components/ResumeLink";
import { Arrow } from "@/components/icons";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { Flow } from "@/components/ui/Flow";
import { SectionHead } from "@/components/ui/SectionHead";
import { featuredProjects } from "@/content/projects";
import { site } from "@/content/site";
import { HeroBox, type Highlight } from "./HeroBox";
import { Terminal } from "./Terminal";
import { terminalData } from "./terminal-data";
import styles from "./Home.module.css";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

/* ------------------------------------------------------------------ */
/* Hero box highlights: the word formed in dots, and the line typed     */
/* underneath describing what was actually done.                        */
/* ------------------------------------------------------------------ */
export const highlights: Highlight[] = [
    {
    word: "RAG",
    line: "Built a hybrid RAG pipeline with reranking and citations",
  },
  {
    word: "215+ DOCS",
    line: "Made 215+ university policies searchable in plain English",
  },
  {
    word: "AI AGENTS",
    line: "Embedded LLM agents in multi-step automation workflows",
  },
  {
    word: "30+ FLOWS",
    line: "Automated 30+ operational processes with n8n workflows",
  },
  {
    word: "FastAPI",
    line: "Built FastAPI backends with auth, user roles and audit logs",
  },
  {
    word: "56 API Endpoints",
    line: "Designed 56 validated, rate-limited REST API endpoints",
  },
  {
    word: "108 TESTS",
    line: "Wrote 108 automated tests running in CI on every push",
  },
  {
    word: "FULL-STACK",
    line: "Built and deployed a live Next.js + FastAPI + Postgres app",
  },
  {
    word: "20+ USERS",
    line: "Ran usability tests with 20+ real users and shipped the fixes",
  },
];

/* ------------------------------------------------------------------ */
/* Hero: role line, availability badge, name, headline, intro, actions  */
/* ------------------------------------------------------------------ */
/* ── 1. HERO ─ role line, open-to-work badge, name, headline, intro and the
   highlight box (HeroBox) with the dot-matrix words and typewriter line. */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="wrap">
        <div className={styles.heroTop} data-reveal="up">
          <span className={styles.heroRole}>{site.roleLine}</span>
          {site.availability && (
            <span className="badge glow-border">{site.availability}</span>
          )}
        </div>

        <div className={`grid ${styles.heroMain}`}>
          <div className={styles.heroText}>
            <h1 id="hero-title" className={styles.name} data-reveal="words">
              Sudipta Biswas <span className={styles.last}>Durbar</span>
            </h1>
            <p className={styles.headline} data-reveal="up" style={d(4)}>
              {site.headline}
            </p>
            <p className={styles.intro} data-reveal="up" style={d(5)}>
              {site.intro}
            </p>
            <div className={styles.heroActions} data-reveal="up" style={d(6)}>
              <Link href="/projects" className="btn btn-primary">
                View projects <Arrow size={16} />
              </Link>
              <ResumeLink label="View resume" />
            </div>
          </div>
          <HeroBox items={highlights} />
        </div>
      </div>
    </section>
  );
}

/* ── 2. AT A GLANCE ─ the Focus / Experience / Toolkit strip under the hero. */
export function Index() {
  const rows = [
    {
      k: "Focus",
      v: "AI application development: RAG System, AI agents and automation. Backed by full-stack engineering",
    },
    {
      k: "Experience",
      v: "2 AI internships and contributing as a project Team Lead, plus years of experience in working with customers",
    },
    {
      k: "Toolkit",
      v: "Python · FastAPI · Qdrant · n8n · TypeScript · Next.js · Docker · Playwright",
    },
  ];
  return (
    <section className="wrap" aria-label="At a glance">
      <dl className={styles.index} data-reveal="stagger">
        {rows.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ── 3. FEATURED WORK ─ stacked project cards. Each card enters with the red
   curtain sweep (data-reveal="curtain") and has GitHub/demo buttons. */
export function Work() {
  const tones = [styles.toneLight, styles.toneChar];
  return (
    <section className="wrap section" aria-labelledby="work-title">
      <SectionHead
        index="01"
        label="Featured work"
        id="work-title"
        title="Engineering practical applications from real-world requirements."
        action={
          <Link href="/projects" className="link">
            View all projects →
          </Link>
        }
      />
      <ol role="list" className={styles.stack} data-stack>
        {featuredProjects.map((p, i) => (
          <li
            key={p.slug}
            className={`${styles.card} ${tones[i % tones.length]}`}
            data-stack-card
            data-reveal="curtain"
            style={{ "--i": i } as CSSProperties}
          >
            <div className={styles.cardMeta}>
              <span>
                {String(i + 1).padStart(2, "0")} /{" "}
                {String(featuredProjects.length).padStart(2, "0")}
              </span>
              <span>{p.category}</span>
            </div>
            <div className={styles.cardMain}>
              <h3 className={styles.cardTitle}>
                <Link href={`/projects/${p.slug}`} className={styles.cardLink}>
                  {p.title}
                </Link>
              </h3>
              <p className={styles.cardSummary}>{p.summary}</p>
              <p className={styles.cardRole}>{p.contribution}</p>
            </div>
            <div className={styles.cardFlow}>
              <p className={styles.cardFlowLabel}>How it works</p>
              <Flow steps={p.schematic} layout="column" />
            </div>
            <div className={styles.cardFoot}>
              <ul role="list" className="chips">
                {p.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              <div className={styles.cardActions}>
                <ProjectLinks project={p} />
                <span className={styles.cardMore} aria-hidden="true">
                  Case study <Arrow size={16} />
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── 4. TERMINAL ─ dark band with the interactive terminal. */
export function Pipeline() {
  const data = terminalData();

  return (
    <section className={`char ${styles.pipeWrap}`} aria-labelledby="pipe-title">
      <div className={`wrap grid ${styles.pipeline}`}>
        <div className={styles.pipeText}>
          <p className="eyebrow">
            <b>02</b> Under the hood
          </p>
          <h2 id="pipe-title" className={styles.pipeTitle} data-reveal="words">
            Explore about me, from the command line
          </h2>
          <p className="lede" data-reveal="up" style={d(2)}>
            Ask in the terminal for my skills, open a project,
            switch the theme - or type <code>hire</code>.
          </p>
          <ul role="list" className={styles.pipeFacts} data-reveal="stagger">
            <li>
              <b>Build</b> Gounded AI applications with citations
            </li>
            <li>
              <b>Design</b> APIs, data models and system architecture
            </li>
            <li>
              <b>Automate</b> AI-assisted workflows and process automation
            </li>
            <li>
              <b>Test</b> Application behaviour, performance and accessibility
            </li>
          </ul>
        </div>
        <div className={styles.termCol} data-reveal="up" style={d(2)}>
          <Terminal data={data} />
        </div>
      </div>
    </section>
  );
}

/* ── 5. JOURNEY ─ numbered cards summarising study, internships and work. */
export function Journey() {
  const items = [
    {
      n: "30+",
      label: "AI automation workflows built",
      title: "AI engineering in practice",
      body: "I've built automation workflows integrating AI agents, researched how language models can coordinate services on their own and engineered a production grade RAG system with grounding",
    },
    {
      n: "20+",
      label: "real users in usability testing",
      title: "Leading and delivering",
      body: "I've led a team from client requirements to final handover, owned architecture and testing decisions, and mentored new students through their first weeks at university.",
    },
    {
      n: "3 yrs",
      label: "Experience of customer-facing work",
      title: "Working with people",
      body: "Alongside my degree I've worked aacross hospitality, retail, events and security. These roles have strengthened my communication, teamwork, reliability and ability to handle demanding situations.",
    },
  ];
  return (
    <section className="wrap section" aria-labelledby="journey-title">
      <SectionHead
        index="03"
        label="Experience"
        id="journey-title"
        title="Experience in practice"
        action={
          <Link href="/experience" className="link">
            View all work →
          </Link>
        }
      />
      <ul role="list" className={styles.summaryGrid} data-reveal="stagger">
        {items.map((it) => (
          <li key={it.title} className={styles.summaryCard}>
            <p className={styles.summaryNum}>
              {it.n}
              <span>{it.label}</span>
            </p>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Approach: one statement, then the four principles behind it          */
/* ------------------------------------------------------------------ */
const principles = [
  {
    title: "Problem first",
    body: "I talk to the people involved and pin down what “done” means before writing any code.",
  },
  {
    title: "Design before code",
    body: "I map the architecture, data flow and failure cases first, so the build has a clear shape.",
  },
  {
    title: "Prove it works",
    body: "End-to-end tests, load tests and real users, not assumptions.",
  },
  {
    title: "Own it end to end",
    body: "From requirement gathering to handover documentation, I see the work through.",
  },
];

/* ── 6. APPROACH ─ the approach statement and the four principles. */
export function Statement() {
  return (
    <section className="wrap section rule-top" aria-label="Approach">
      <div className="grid">
        <p className={`eyebrow ${styles.statementLabel}`}>
          <b>04</b> Approach
        </p>
        <div className={styles.statementBody}>
          <p className={styles.statement} data-reveal="up">
            
            I start by {" "}
            <span className="mark">understanding the problem</span> and the people using the software. From there, I {" "}
            <span className="mark">design the system</span>, implement the right solution, and {" "}
            <span className="mark">validate it through testing</span> - using AI where it adds practical value rather than forcing it into every application.
          </p>
          <ol role="list" className={styles.principles} data-reveal="stagger">
            {principles.map((pr, i) => (
              <li key={pr.title}>
                <span className={styles.principleNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{pr.title}</h3>
                <p>{pr.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/about"
            className="link link-accent"
            data-reveal="up"
            style={d(2)}
          >
            More about me →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── 7. CALL TO ACTION ─ the hiring message with contact and resume buttons. */
export function Cta() {
  return (
    <section className={styles.cta} aria-labelledby="cta-title">
      <div className="wrap grid">
        <p className={styles.ctaLabel}>
          From Idea to Production
        </p>
        <h2 id="cta-title" className={styles.ctaTitle} data-reveal="words">
          Bring the problem. I&apos;ll engineer the system.
        </h2>
        <div className={styles.ctaSide}>
          <p>
            Hiring for AI, backend or full-stack roles? I&apos;m ready to start,
            so let&apos;s talk about what your team is building.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className={`btn ${styles.ctaPrimary}`}>
              Get in touch <Arrow size={16} />
            </Link>
            <ResumeLink
              className={`btn btn-resume ${styles.ctaResume}`}
              label="View resume"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
