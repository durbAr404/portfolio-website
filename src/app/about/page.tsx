
/**
 * About page (/about): personal story, strengths, interests,
 * problem-solving approach, current learning and education.
 * Page content lives in the arrays at the top of the file.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ResumeLink } from "@/components/ResumeLink";
import { PageHeader } from "@/components/ui/PageHeader";
import p from "@/components/ui/Pages.module.css";
import { site } from "@/content/site";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: the curiosity behind the work, technical strengths, interests, approach to problem-solving and current learning.`,
  alternates: { canonical: "/about" },
};

/* ------------------------------------------------------------------ */
/* Page content                                                       */
/* ------------------------------------------------------------------ */

/** Technical strengths, supported by examples from my projects and work. */
const strengths = [
  {
    title: "Building AI applications",
    body: "I focus on making AI applications useful and reliable. In a institutional Policy DB Assistant, I contributed to hybrid retrieval, reranking and citation validation to keep responses grounded in source documents.",
  },
  {
    title: "Backend engineering and testing",
    body: "I've heavily worked on APIs, data modelling, validation and authentication using FastAPI and TypeScript. I also apply automated and load testing to assess application behaviour.",
  },
  {
    title: "Thinking beyond individual features",
    body: "I consider how components, data flows and dependencies fit together, including potential failure points. I also value clear documentation and maintainable systems.",
  },
  {
    title: "Collaboration and ownership",
    body: "I've coordinated a client-driven project, contributed to technical decisions and worked according to the client's requirements through project delivery, including usability testing with over 20 participants.",
  },
  {
    title: "Communication and teamwork",
    body: "My experience across customer service, hospitality, retail and event security operations has taught me to communicate clearly, work well with others, and stay composed in demanding situations.",
  },
];

/** Interests outside software development. */
/** Interests outside software development. */
const beyond = [
  {
    title: "Going inside the rabbit holes",
    body: "One question leads me to another. I enjoy exploring unfamiliar topics, following unexpected connections and learning things I wasn't originally looking for.",
  },
  {
    title: "Keeping up with the world",
    body: "I follow international relations, geopolitical developments and the global economy. I find it interesting how events in one part of the world can influence so many others.",
  },
  {
    title: "Exploring emerging ideas",
    body: "There's always a new AI model or development catching my attention. I enjoy keeping up by reading research papers and exploring what language models and emerging technologies might make possible.",
  },
  {
    title: "Capturing the moment",
    body: "I enjoy capturing architecture, street scenes and everyday moments. I often find myself noticing interesting details and perspectives when exploring a place.",
  },
  {
    title: "Exploring new places",
    body: "I enjoy discovering unfamiliar places, experiencing different cultures and finding interesting spots beyond the usual tourist destinations.",
  }
];

const languages = ["English", "Bangla", "Hindi", "Urdu"];

/** How I approach solving a problem. */
const approach = [
  [
    "Understand the problem",
    "Before writing code, I look at who uses the system, how they currently work around the issue, and what a meaningful fix actually requires. Defining clear requirements and success criteria upfront prevents building unnecessary complexity.",
  ],
  [
    "Design the system",
    "I map out core components, data flows, and service boundaries early-weighing trade-offs, dependencies, and failure modes before implementation begins. A clear architectural blueprint keeps the codebase coherent as features grow.",
  ],
  [
    "Build in small steps",
    "I break complex features into self-contained modules that can be built, validated, and verified independently. Enforcing strict validation at system boundaries catches bugs early and keeps each stage predictable.",
  ],
  [
    "Test like a user",
    "Beyond happy-path checks, I exercise end-to-end flows with malformed inputs, edge cases, and service failures. For AI features, I verify that outputs remain grounded in retrieved evidence rather than unverified guesses.",
  ],
  [
    "Improve and hand over",
    "Real usage exposes friction that isolated tests miss. I refine the product from actual feedback, write clear documentation, and record key architectural decisions so the next engineer can maintain and extend the system with confidence.",
  ],
];

/** Current learning areas, not presented as professional experience. */
const learning = [
  {
    title: "Cloud and infrastructure",
    body: "Learning how to deploy, secure and maintain applications in cloud environments, with a focus on could services, Linux, networking and application monitoring.",
  },
  {
    title: "LLM evaluation and LLMOps",
    body: "Exploring how to evaluate LLM applications through retrieval and response quality, factual grounding, evaluation datasets, automated testing, tracing, and monitoring model latency and costs.",
  },
  {
    title: "Large-scale computing",
    body: "Understanding how large technology companies power their services through data centres, server and GPU infrastructure, distributed storage, networking, large-scale data processing and fault-tolerant systems.",
  },
];

export default function AboutPage() {
  const e = site.education;

  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            The person behind the <em>code</em>.
          </>
        }
        lede="Hi, I'm Sudipta. A little about me: I've always been curious about how things work and what's possible. I enjoy exploring new ideas, solving problems, and turning curiosity into something tangible."
      />

      <div className="wrap">
        {/* 01 · Story */}
        <section className={p.block} aria-labelledby="story-h">
          <div className={p.blockHead}>
            <p className="eyebrow">
              <b>01</b> The Beginning
            </p>
            <h2 id="story-h" className={p.blockTitle} data-reveal="words">
              All started with a video game
            </h2>
          </div>

          <div className={p.blockBody}>
            <div className={`prose ${styles.story}`} data-reveal="up">
              <p className={styles.storyLead}>
                Growing up, I spent countless hours playing GTA Vice City.
                Eventually, I became just as curious about how the game worked
                as I was about playing it.
              </p>

              <p>
                I started wondering: how does an entire city fit inside a
                small screen? How do the cars know where to drive? Why do people on the street react to what&apos;s happening around them? I didn&apos;t have the answers at that time, but I couldn&apos;t stop asking the questions.
              </p>

              <p>
                Those questions pulled me towards computers. I started
                exploring how a software was made, and
                eventually how to write it myself. By the time I chose my
                degree, computer science didn&apos;t feel like a decision. It was
                where my curiosity had been heading all along.
              </p>

              <p>
                AI became a natural extension of that curiosity. At
                university, I became interested in how machines could learn
                patterns from data, make predictions and tackle problems
                beyond traditional rule-based approaches. That interest led
                me to major in Artificial Intelligence and explore how these
                ideas could be applied to practical software.
              </p>

              <p>
                Today, that curiosity has taken me into AI application
                development and it&apos;s core component - Backend Engineering. I&apos;ve worked on a Retrieval-Augmented Generation (RAG) system for institutional policies, built automation workflows and contributed to a research projet regarding LLM-based service coordination.
              </p>
                
              <p>
                I still enjoy understanding what&apos;s happening beneath the
                surface, but now I get to turn those questions into systems I
                can design, build and test.
              </p>
            </div>
          </div>
        </section>

        {/* 02 · What I bring */}
        <section className={p.block} aria-labelledby="bring-h">
          <div className={p.blockHead}>
            <p className="eyebrow">
              <b>02</b> Strengths
            </p>
            <h2 id="bring-h" className={p.blockTitle} data-reveal="words">
              What I bring
            </h2>
          </div>

          <div className={p.blockBody}>
            <ul role="list" className={styles.bring} data-reveal="stagger">
              {strengths.map((b, i) => (
                <li key={b.title} className={styles.bringItem}>
                  <span className={styles.bringNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 · Beyond the screen */}
        <section className={p.block} aria-labelledby="life-h">
          <div className={p.blockHead}>
            <p className="eyebrow">
              <b>03</b> Beyond the screen
            </p>
            <h2 id="life-h" className={p.blockTitle} data-reveal="words">
              What I do when I&apos;m not coding
            </h2>
          </div>

          <div className={p.blockBody}>
            <ul role="list" className={styles.life} data-reveal="stagger">
              {beyond.map((b) => (
                <li key={b.title} className={styles.lifeItem}>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </li>
              ))}
            </ul>

            <div className={styles.langs} data-reveal="up">
              <h3 className={styles.smallHead}>Languages I speak</h3>
              <ul role="list" className={styles.langList}>
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 04 · How I approach solving a problem */}
        <section className={p.block} aria-labelledby="proc-h">
          <div className={p.blockHead}>
            <p className="eyebrow">
              <b>04</b> Approach
            </p>
            <h2 id="proc-h" className={p.blockTitle} data-reveal="words">
              How I approach solving a problem
            </h2>
          </div>

          <div className={p.blockBody}>
            <ol role="list" className={p.steps} data-reveal="stagger">
              {approach.map(([title, body]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 · What I'm learning now */}
        <section className={p.block} aria-labelledby="learn-h">
          <div className={p.blockHead}>
            <p className="eyebrow">
              <b>05</b> Learning
            </p>
            <h2 id="learn-h" className={p.blockTitle} data-reveal="words">
              What I&apos;m learning now
            </h2>
            <p className="lede">
              The areas I&apos;m actively working to understand and improve.
            </p>
          </div>

          <div className={p.blockBody}>
            <ul role="list" className={styles.learn} data-reveal="stagger">
              {learning.map((l) => (
                <li key={l.title} className={styles.learnItem}>
                  <h3>{l.title}</h3>
                  <p>{l.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 06 · Education */}
        <section className={p.block} aria-labelledby="edu-h">
          <div className={p.blockHead}>
            <p className="eyebrow">
              <b>06</b> Education
            </p>
            <h2 id="edu-h" className={p.blockTitle} data-reveal="words">
              Education
            </h2>
          </div>

          <div className={p.blockBody}>
            <div className={styles.edu} data-reveal="up">
              <div>
                <h3 className={styles.eduDegree}>{e.degree}</h3>
                <p className={styles.eduMeta}>{e.institution}</p>
              </div>

              <dl className={styles.eduFacts}>
                <div>
                  <dt>Grade</dt>
                  <dd>{e.result}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 07 · Keep exploring */}
        <section className={p.block} aria-labelledby="explore-h">
          <div className={p.blockHead}>
            <h2 id="explore-h" className={p.blockTitle} data-reveal="words">
              Keep exploring
            </h2>
          </div>

          <div className={p.blockBody}>
            <div className={`${p.actions} ${styles.actions}`}>
              <Link href="/projects" className="btn btn-primary">
                Projects
              </Link>
              <Link href="/experience" className="btn">
                Experience
              </Link>
              <Link href="/technical-focus" className="btn">
                Technical focus
              </Link>
              <ResumeLink />
              <Link href="/contact" className="btn">
                Contact
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
