import type { Project } from "./types";

/*
 * Projects. Order here = order on /projects.
 * Rules: only verified facts; planned work is labelled as planned; no invented metrics.
 * Items marked TODO need confirming against the source code / documents before publishing.
 */

export const projects: Project[] = [
  {
    slug: "policy-db-assistant",
    number: "01",
    title: "Policy DB Assistant",
    category: "AI application · RAG · Backend",
    summary:
      "An AI-powered university policy assistant that answers natural-language questions using 215 official policy documents. It combines keyword and semantic search, reranking and source citations, with an insufficient-evidence fallback when the retrieved information cannot support an answer.",
    contribution:
      "Project lead · End-to-end development",
    stack: ["Python", "FastAPI", "Qdrant", "SQLite FTS5", "bge-m3"],
    schematic: [
      "User question",
      "FastAPI · JWT auth",
      "Keyword search · SQLite FTS5",
      "Semantic search · Qdrant + bge-m3",
      "Reciprocal Rank Fusion",
      "Reranking",
      "LLM · DeepSeek → Gemini → Claude",
      "Grounding & citation validation",
      "Cited answer or escalation",
      "Audit log",
    ],
    featured: true,
    glance: {
      context: "Client-driven project · Sponsored by La Trobe University",
      role: "Project team lead & AI developer",
      status:
        "Completed · Handed over October 2026 · Not publicly deployed due to university access requirements",
    },
    links: {
      repo: "https://github.com/durbAr404/LaTrobe-University-Policy-DB-Chatbot",
      // "View demo" button: when a live demo is ready, put its URL on the
      // line below and uncomment it, then delete the "demo: null" line.
      // demo: "https://your-demo-url.example",
      demo: null,
    },
    gallery: [
      // { file: "screenshot-01", caption: "Asking a policy question" },
      // {
      //   file: "screenshot-02",
      //   caption: "A grounded answer with clickable citations",
      // },
      // {
      //   file: "screenshot-03",
      //   caption:
      //     "Insufficient evidence: the assistant escalates instead of guessing",
      // },
      // { file: "screenshot-04", caption: "Conversation history" },
      // { file: "screenshot-05", caption: "Admin or monitoring view" },
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            kind: "text",
            paragraphs: [
                "Policy DB Assistant allows students and staff to ask questions about university policies in plain English and receive answers supported by relevant policy documents and clickable source citations.",
                "When the retrieved evidence is insufficient to support an answer, the assistant indicates this and escalates the question rather than generating an unsupported response.",
            ],
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "University policies and supporting staff documents are long, numerous and written for compliance rather than quick lookup. Finding the specific rule that answers a question usually means knowing which document to open first.",
              "For policy questions, a confident wrong answer is worse than no answer. The system had to be useful and also honest about what it could support.",
            ],
          },
        ],
      },
      {
        id: "role",
        title: "Scope of work",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "I was responsible for the project's end-to-end technical development, from architecture and implementation through to testing and handover. The following outlines the areas I independently handled and the work I delivered:",
            ],
          },
          {
            kind: "list",
            items: [
              "Project planning, coordination and regular meetings with the project owner",
              "Requirements analysis and translation of client needs into technical architecture and implementation priorities",
              "End-to-end system architecture and backend development using Python and FastAPI",
              "RAG pipeline design and implementation, including document processing, embeddings and hybrid retrieval",
              "Semantic and keyword search integration using Qdrant and SQLite FTS5",
              "Retrieval ranking, Reciprocal Rank Fusion, reranking and evidence-grounded response generation",
              "LLM provider integration, fallback handling and insufficient-evidence responses",
              "Authentication, conversation management and supporting backend services",
              "Technical testing, usability validation with more than 20 participants and frontend refinements",
              "Technical documentation, maintenance guides, user manuals and project handover",
            ],
          },
        ],
      },
      {
        id: "stack",
        title: "Technology",
        blocks: [
          {
            kind: "stack",
            groups: [
              {
                label: "Backend",
                items: ["Python", "FastAPI", "SQLAlchemy 2.0", "SQLite"],
              },
              {
                label: "Retrieval",
                items: ["SQLite FTS5", "Qdrant", "BAAI/bge-m3 (1024-dim)"],
              },
              {
                label: "LLMs",
                items: [
                  "DeepSeek (primary)",
                  "Gemini (fallback)",
                  "Claude (secondary fallback)",
                ],
              },
              {
                label: "Frontend",
                items: [
                  "HTML",
                  "CSS",
                  "JavaScript (ES modules)",
                  "Marked",
                  "DOMPurify",
                ],
              },
              { label: "Infrastructure", items: ["Docker", "Nginx"] },
            ],
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "The system has two main flows: an indexing pipeline that prepares the policy corpus and a request pipeline that processes user questions. Both the semantic and keyword indexes are built from the same document chunks, allowing their search results to be combined during retrieval.",
            ],
          },
          {
            kind: "architecture",
            caption: "Indexing flow: preparing the policy corpus",
            steps: [
              {
                label: "Policy documents",
                detail: "215 official university policies",
              },
              {
                label: "Chunking",
                detail: "Documents split into retrievable passages",
              },
              {
                label: "Embedding",
                detail: "BAAI/bge-m3, 1024-dimensional vectors",
              },
              {
                label: "Vector index",
                detail: "Qdrant collection policy_chunks",
              },
              {
                label: "Keyword index",
                detail: "SQLite FTS5 over the same chunks",
              },
            ],
          },
          {
            kind: "architecture",
            caption: "Request flow: from question to cited answer",
            steps: [
              {
                label: "Browser",
                detail: "User asks a question in plain English",
              },
              {
                label: "FastAPI",
                detail:
                  "JWT auth, role-based access, validation, orchestration",
              },
              {
                label: "Keyword search",
                detail: "SQLite FTS5 — exact terms and policy names",
              },
              {
                label: "Semantic search",
                detail: "Qdrant + bge-m3 — loosely phrased questions",
              },
              {
                label: "Rank fusion",
                detail: "Reciprocal Rank Fusion, k = 60, top 20",
              },
              {
                label: "Reranking",
                detail: "Fused results re-ordered before generation",
              },
              {
                label: "LLM routing",
                detail: "DeepSeek, falling back to Gemini, then Claude",
              },
              {
                label: "Grounding & citations",
                detail: "Evidence check, citation validation, confidence",
              },
              {
                label: "Response",
                detail: "Cited answer — or grounded=false and escalation",
              },
              {
                label: "Audit log",
                detail: "Conversation and request recorded",
              },
            ],
          },
          {
            kind: "definitions",
            items: [
              {
                term: "API layer",
                detail:
                  "FastAPI owns authentication, input validation and orchestration. Retrieval and model calls sit behind it, so the browser never talks to a model provider directly.",
              },
              {
                term: "Retrieval layer",
                detail:
                  "Keyword and semantic searches retrieve candidates using different relevance signals. Their results are combined through Reciprocal Rank Fusion and reranked before being passed to the generation stage.",
              },
              {
                term: "Generation layer",
                detail:
                  "An ordered provider chain uses DeepSeek as the primary model, with Gemini and Claude configured as fallbacks when the preceding provider cannot complete a request.",
              },
              {
                term: "Trust layer",
                detail:
                  "Retrieved evidence is checked and structured citations are validated before the response is returned. When the evidence is insufficient, the system can flag the response and escalate rather than generating an unsupported answer.",
              },
              {
                term: "Operations",
                detail:
                  "Conversations, audit logging and health endpoints make the system observable and maintainable after handover.",
              },
            ],
          },
        ],
      },
      {
        id: "implementation",
        title: "Implementation",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Corpus",
                detail:
                  "215 raw policy documents, split into chunks and stored in the Qdrant collection policy_chunks.",
              },
              {
                term: "Embeddings",
                detail:
                  "BAAI/bge-m3, producing 1024-dimensional vectors for semantic search.",
              },
              {
                term: "Keyword search",
                detail:
                  "SQLite FTS5 full-text index over the same content, for exact terms and policy names.",
              },
              {
                term: "Fusion",
                detail:
                  "Reciprocal Rank Fusion (k = 60) merges both result lists; the top 20 chunks go forward.",
              },
              {
                term: "Reranking",
                detail:
                  "The fused candidates are reranked so the most relevant evidence reaches the model first.",
              },
              {
                term: "Generation",
                detail:
                  "DeepSeek is the primary model, with Gemini and then Claude as fallbacks if a provider fails.",
              },
              {
                term: "Citation validation",
                detail:
                  "Structured citations are checked against the retrieved evidence to ensure that cited source references correspond to documents available to the response pipeline.",
              },
              {
                term: "No evidence",
                detail:
                  "When the system cannot establish sufficient supporting evidence, it can return grounded=false, set confidence to 0 and escalate the question instead of presenting an unsupported answer.",
              },
              {
                term: "Backend services",
                detail:
                  "Python, FastAPI and SQLAlchemy: authentication, role-based access, conversation management, audit logging and health monitoring.",
              },
            ],
          },
        ],
      },
      {
        id: "decisions",
        title: "Engineering decisions",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Hybrid over pure Vector Search",
                detail:
                  "Policy questions mix exact terms (document titles, specific wording) with loosely phrased questions. Keyword search handles the first, embeddings the second. Combining them covers both.",
              },
              {
                term: "Rank Fusion over Score Blending",
                detail:
                  "BM25-style scores and cosine similarities sit on different scales. RRF combines result positions instead of raw scores, so no calibration between the two systems is needed.",
              },
              {
                term: "A fallback chain of LLM providers",
                detail:
                  "Relying on a single external model provider creates a dependency on its availability. An ordered fallback chain provides alternative providers when the primary service cannot complete a request.",
              },
              {
                term: "Refuse rather than guess",
                detail:
                  "A wrong answer about a policy can mislead someone about their obligations. Explicit insufficient-evidence handling makes the system's limits visible to the user.",
              },
            ],
          },
        ],
      },
      {
        id: "security",
        title: "Authentication & security",
        blocks: [
          // TODO: confirm which of these shipped in the handover build.
          {
            kind: "table",
            caption: "What was implemented versus explored",
            columns: ["Approach", "Status"],
            rows: [
              ["JWT (HS256), 60-minute token lifetime", "Implemented"],
              ["Argon2id password hashing", "Implemented"],
              ["Auth0 (RS256 / JWKS)", "Explored as alternative considering potential integration by university"],
            ],
          },
          {
            kind: "text",
            paragraphs: [
              "Markdown responses are rendered using Marked and sanitised with DOMPurify before being inserted into the page.",
            ],
          },
        ],
      },
      {
        id: "evaluation",
        title: "Testing & evaluation",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "During the 'CS/IT Capstone Project Usability Trial' event held On 24 September 2026, more than 20 real users - mostly students, along with staff and academics tested the application. The trial surfaced several interface issues, which was fixed before handover.",
            ],
          },
          {
            kind: "note",
            text: "No incorrect or fabricated answers were observed or reported during the usability session or my development testing. This was an observational finding, not a formal measurement of answer accuracy or hallucination rate.",
          },
        ],
      },
      {
        id: "limitations",
        title: "Limitations",
        blocks: [
          {
            kind: "list",
            items: [
              "The application is not publicly deployed due to university access requirements.",
              "Evaluation focused on usability; no benchmarked retrieval or answer-accuracy metrics were produced.",
              "The frontend uses HTML, CSS and JavaScript rather than a component-based frontend framework."
            ],
          },
        ],
      },
      {
        id: "documentation",
        title: "Documentation",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "The project was handed over to the project owner with version 1.0 of the handover documentation, dated 12 October 2026, including system maintenance guides and user manuals.",
            ],
          },
        ],
      },
    ],
  },
{
    slug: "phoneme-activity-builder",
    number: "02",
    title: "Phoneme Studio",
    category: "Full-stack Application · Speech Pathology Education",
    summary:
      "A free, production-style web app for speech pathology educators to build phoneme Wordle and word search games for Australian English. Rebuilt from my individual university project into a Next.js website, a separate FastAPI service and a hosted Postgres database, with security, observability, automated tests and CI.",
    contribution:
      "Solo developer · Architecture · Frontend · Backend API · Database design · Security · Testing and CI · Deployment",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Playwright", "GitHub Actions"],
    schematic: [
      "Educator or student in the browser",
      "Next.js 15 on Vercel",
      "CSP nonce · /api forwarded",
      "FastAPI on Render",
      "CSRF · rate limits · roles",
      "Routers → services → models",
      "SQLAlchemy · Alembic",
      "PostgreSQL on Neon · 17 tables",
      "GitHub Actions CI · CodeQL",
      "Runs at $0",
    ],
    featured: true,
    glance: {
      context: "This project was developed for speech pathology educators in Health Science Department, La Trobe University",
      role: "Solo full-stack developer · Designed and built both versions",
      status: "Live · Vercel, Render and Neon",
    },
    links: {
      repo: "https://github.com/durbAr404/phoneme-studio",
      demo: "https://phoneme-studio.vercel.app",
    },
    gallery: [
      // { file: "screenshot-01", caption: "Home page" },
      // { file: "screenshot-02", caption: "Building a phoneme Wordle" },
      // { file: "screenshot-03", caption: "Word search game" },
      // { file: "screenshot-04", caption: "Admin demo: System health" },
      // { file: "screenshot-05", caption: "Developers guide" },
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "Phoneme Studio turns Australian English words into sound puzzles: a phoneme Wordle and a phoneme word search, written in HCE symbols so students practise hearing the sounds inside words rather than reading the letters.",
              "Teachers build a game in about a minute and share it as a link, a QR code, a printable worksheet or an offline file. Students play on any device with no account, and everyone gets the same new word each day in the daily challenge.",
              "It began as my individual university project. Version 1 proved the idea; version 2 is a ground-up rebuild designed to run as a real public service, with a separate API, a hosted database, security, monitoring and tests in CI.",
            ],
          },
          {
            kind: "note",
            text: "It is designed as a learning resource and makes no clinical claims. The application has not undergone clinical validation.",
          },
        ],
      },
      {
        id: "comparison",
        title: "From university project to rebuild",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "Version 1 was a single Next.js app built across assessed assignments. It worked well in a classroom, but it couldn't be shared publicly: SQLite can't handle many people writing at once, there was no safe way to share games without accounts, and its tests ran only by hand. Version 2 keeps what worked, including normalised phoneme storage and offline export, and adds what a public service needs.",
            ],
          },
          {
            kind: "table",
            caption: "What changed between versions",
            columns: ["", "Version 1 (university project)", "Version 2 (rebuild)"],
            rows: [
              ["Architecture", "One Next.js app with API routes", "Next.js website + separate FastAPI service + hosted database"],
              ["Server language", "TypeScript", "Python"],
              ["Database", "SQLite, Prisma (9 models)", "PostgreSQL on Neon, SQLAlchemy, Alembic (17 tables)"],
              ["API", "17 REST routes, Zod validation", "57 endpoints (18 public), Pydantic validation, per-route rate limits"],
              ["Saving and sharing", "Saved in the database; offline HTML export", "Browser-first saving, save codes, immutable share links with QR codes, offline export"],
              ["Accounts and security", "Input validation; no sign-in", "Server-side sessions, roles, CSRF, CSP, rate limits, lockout, audit log"],
              ["Observability", "Usage dashboard, metrics API, health check", "Request IDs, JSON logs, p95 latency, Core Web Vitals, admin dashboard"],
              ["Testing", "4 Playwright tests, JMeter, Lighthouse, run by hand", "46 API tests, unit tests, 57 Playwright tests with axe, run in CI"],
              ["CI/CD", "None", "GitHub Actions on every push, CodeQL, Dependabot"],
              ["Hosting", "Docker", "Vercel, Render and Neon, live and public at $0"],
            ],
          },
        ],
      },
      {
        id: "stack",
        title: "Technology",
        blocks: [
          {
            kind: "stack",
            groups: [
              { label: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4"] },
              { label: "Backend", items: ["Python 3.12", "FastAPI", "Pydantic v2", "Uvicorn"] },
              { label: "Data", items: ["PostgreSQL 16 (Neon)", "SQLAlchemy 2", "Alembic", "localStorage"] },
              { label: "Security", items: ["Server-side sessions", "CSRF checks", "Nonce-based CSP", "Rate limits"] },
              { label: "Observability", items: ["Request IDs", "structlog", "Core Web Vitals", "Vercel Analytics", "Sentry (optional)"] },
              { label: "Testing", items: ["pytest", "Vitest", "Playwright", "axe"] },
              { label: "Delivery", items: ["GitHub Actions", "CodeQL", "Dependabot", "Docker", "Vercel", "Render"] },
            ],
          },
          {
            kind: "note",
            text: "Version 1 used Next.js 16, React 19, TypeScript, Tailwind CSS, Prisma 6 with SQLite, Zod, Docker, Playwright, JMeter and Lighthouse.",
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "The browser only ever talks to one address. Next.js serves the pages and forwards anything under /api to FastAPI, so cookies stay first-party and there is no cross-origin setup. Inside the API, routers validate requests, services hold the logic, and models map to Postgres through SQLAlchemy with Alembic migrations.",
            ],
          },
          {
            kind: "architecture",
            caption: "Version 2: the life of a write request",
            steps: [
              { label: "Browser", detail: "Sends POST /api/saves to the site's own address" },
              { label: "Next.js middleware", detail: "Adds a CSP nonce and security headers, forwards /api" },
              { label: "Request ID", detail: "FastAPI tags the request and starts a timer" },
              { label: "CSRF check", detail: "Custom header and allowed Origin, else 403" },
              { label: "Rate limit", detail: "Per-route limit, else 429" },
              { label: "Router", detail: "Pydantic validation and role check, else 422 / 403" },
              { label: "Service", detail: "Business logic" },
              { label: "PostgreSQL", detail: "SQLAlchemy writes to Neon" },
              { label: "Response", detail: "Request ID returned; route, status and time recorded" },
            ],
          },
          {
            kind: "architecture",
            caption: "Saving without accounts: how a save code moves a workspace",
            steps: [
              { label: "Device A", detail: "Uploads its workspace from the browser" },
              { label: "API", detail: "Stores it with a hash of a private edit token" },
              { label: "Device A", detail: "Gets a short code; the token never leaves it" },
              { label: "Device B", detail: "Types the code (15 tries per 15 minutes)" },
              { label: "Device B", detail: "Restores the save but can't overwrite it" },
            ],
          },
          {
            kind: "architecture",
            caption: "From push to production",
            steps: [
              { label: "git push to main", detail: "Starts CI and deployments together" },
              { label: "api job", detail: "Ruff, pytest, migrations apply cleanly" },
              { label: "web job", detail: "ESLint, type checks, Vitest, production build" },
              { label: "e2e job", detail: "Playwright + axe, after both pass" },
              { label: "CodeQL", detail: "Security scan of the code" },
              { label: "Deploy", detail: "Vercel (website) and Render (API in Docker)" },
            ],
          },
          {
            kind: "architecture",
            caption: "For comparison: Version 1 request flow (one Next.js app)",
            steps: [
              { label: "Browser", detail: "Educator builds or plays an activity" },
              { label: "Next.js UI", detail: "React components, App Router" },
              { label: "API routes", detail: "17 REST routes" },
              { label: "Validation", detail: "Zod schema on every route" },
              { label: "Prisma ORM", detail: "9 models" },
              { label: "SQLite", detail: "Single database file" },
            ],
          },
          {
            kind: "definitions",
            items: [
              {
                term: "Website",
                detail: "Next.js 15 on Vercel: pages, a nonce-based Content Security Policy, the /api proxy, a daily cleanup job and analytics.",
              },
              {
                term: "API",
                detail: "FastAPI on Render in Docker: routers, services and models, with sessions, roles, rate limits and metrics.",
              },
              {
                term: "Data",
                detail: "PostgreSQL on Neon with 17 tables and Alembic migrations. Games stay in the browser; the database stores only what must be shared.",
              },
              {
                term: "Operations",
                detail: "GitHub Actions CI, CodeQL and Dependabot on every push, plus a scheduled ping that keeps the free API awake.",
              },
            ],
          },
        ],
      },
      {
        id: "implementation",
        title: "Implementation",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Security",
                detail: "Hashed server-side sessions in HttpOnly cookies, server-side role checks, CSRF origin checks, a strict CSP, per-route rate limits, sign-in lockout, hashed IP addresses and an audit log.",
              },
              {
                term: "Observability",
                detail: "Request IDs in headers and structured JSON logs, metrics middleware, stored errors, real-user Core Web Vitals and /health and /ready checks, all feeding an admin System health page.",
              },
              {
                term: "Daily challenge",
                detail: "A seeded shuffle picks the same word for everyone each day with no scheduled job, never repeating within a cycle, and works across timezones.",
              },
              {
                term: "Admin and teacher demos",
                detail: "A full admin dashboard and teacher accounts are built and tested. On the public site they run as read-only demos: a demo role sees only sample data and every write is refused with 403.",
              },
              {
                term: "Privacy and cost",
                detail: "Anonymous players, 90-day data retention, no paid APIs and free hosting tiers, so the site runs at $0.",
              },
            ],
          },
        ],
      },
      {
        id: "evaluation",
        title: "Testing and results",
        blocks: [
          {
            kind: "table",
            caption: "Version 2: automated checks (run in GitHub Actions on every push)",
            columns: ["Check", "Result"],
            rows: [
              ["API tests (pytest, real Postgres)", "46 passed"],
              ["Backend coverage (pytest-cov)", "≈ 89%"],
              ["End-to-end tests (Playwright)", "57 passed, including axe accessibility checks in light and dark themes"],
              ["Unit tests (Vitest)", "Passing"],
              ["Lint, formatting and types", "Ruff, ESLint and TypeScript: clean"],
              ["Migrations", "Rebuilt from scratch on every CI run"],
              ["Security scan", "CodeQL passing"],
            ],
          },
          {
            kind: "table",
            caption: "Version 2: Lighthouse, live site, mobile",
            columns: ["Category", "Score"],
            rows: [
              ["Performance", "98"],
              ["Accessibility", "100"],
              ["Best Practices", "100"],
              ["SEO", "100"],
            ],
          },
          {
            kind: "note",
            text: "Measured in Chrome DevTools on the live home page in an Incognito window. Performance varies between runs and with the free API's sleep state.",
          },
          {
            kind: "table",
            caption: "Version 1: Apache JMeter local load test",
            columns: ["Metric", "Result"],
            rows: [
              ["Load profile", "Staged load profiles; highest configured load labelled up to 1,000 users"],
              ["Samples", "6,165"],
              ["Failures (JMeter-reported)", "0%"],
              ["Average response time", "7,553.54 ms"],
              ["Throughput", "≈ 60.26 requests/s"],
            ],
          },
          {
            kind: "note",
            text: "Version 1 results were run against a local Docker build. Its Lighthouse scores on that build were 90, 100, 100 and 100.",
          },
        ],
      },
      {
        id: "limitations",
        title: "Limitations",
        blocks: [
          {
            kind: "list",
            items: [
              "The API runs on a free plan that sleeps when idle; a scheduled ping keeps it usually awake, but the first visit can be slow.",
              "Admin and teacher accounts are switched off on the public site because it isn't run by an organisation; they are shown as read-only demos.",
              "Frontend unit tests are few; most frontend behaviour is covered by end-to-end tests.",
              "Deployments are not gated by CI: Vercel and Render deploy on every push while CI runs alongside.",
              "Version 2 has not yet been load-tested on the live free-tier hosting.",
            ],
          },
        ],
      },
    ],
  },
  
  {
    slug: "video-object-detection-tracking",
    number: "03",
    title: "Object Detection & Tracking",
    category: "Computer vision · Machine learning",
    summary:
      "A computer vision project that detects objects across a 719-frame video using a pre-trained Mask R-CNN model and tracks them between frames through IoU-based matching.",
    contribution:
      "Implemented the object detection and tracking pipeline, tuned class-specific confidence thresholds and analysed tracking behaviour.",
    stack: ["Python", "PyTorch", "OpenCV", "NumPy", "Mask R-CNN", "ResNet50-FPN"],
    schematic: [
      "Custom video · 719 frames",
      "Frame extraction",
      "Mask R-CNN · ResNet50-FPN",
      "Boxes, labels, scores",
      "Class-specific thresholds",
      "IoU with active tracks",
      "Greedy matching",
      "New tracks for unmatched",
      "Consistent track IDs",
      "Annotated output",
    ],
    featured: false,
    glance: {
      context: "Computer Vision Project",
      role: "Developer",
      status: "Completed",
    },
    links: {
      repo: "https://github.com/durbAr404/object-detection-and-tracking-from-video",
      demo: null,
    },
    gallery: [
      // { file: "screenshot-01", caption: "Detections on a single frame" },
      // { file: "screenshot-02", caption: "Tracked objects keeping their IDs" },
      // { file: "screenshot-03", caption: "Tracks across consecutive frames" },
      // {
      //   file: "screenshot-04",
      //   caption: "A failure case: occlusion or an identity switch",
      // },
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "This project detects objects in each frame of a custom 719-frame video and associates detections across consecutive frames, allowing tracked objects to retain consistent IDs over time.",
              "It combines a pre-trained Mask R-CNN detector with a separate tracking algorithm based on Intersection over Union (IoU).",
            ],
          },
        ],
      },
      {
        id: "architecture",
        title: "Pipeline",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "The pipeline separates detection from tracking. Detection runs on each frame on its own; tracking then links detections across consecutive frames, so a better detector or a better tracker could be swapped in without touching the other half.",
            ],
          },
          {
            kind: "architecture",
            caption:
              "Per-frame detection followed by frame-to-frame association",
            steps: [
              { label: "Video", detail: "719 frames" },
              { label: "Frame extraction", detail: "One image per frame" },
              { label: "Detection", detail: "Mask R-CNN, ResNet50-FPN, COCO" },
              {
                label: "Filtering",
                detail: "Class-specific confidence thresholds",
              },
              { label: "Greedy matching",
                detail: "Detection-track pairs selected in descending IoU order",
              },
              { label: "Output", detail: "Tracked IDs & annotated frames" },
            ],
          },
          {
            kind: "architecture",
            caption: "The tracking step, repeated for every frame",
            steps: [
              {
                label: "Detections at frame t",
                detail: "Filtered boxes with class and score",
              },
              {
                label: "IoU scores",
                detail: "Overlap of each detection with each active track",
              },
              {
                label: "Greedy matching",
                detail: "Highest IoU pairs matched first",
              },
              {
                label: "Update tracks",
                detail: "Matched tracks take the new box",
              },
              {
                label: "Start tracks",
                detail: "Unmatched detections get a new ID",
              },
              { label: "Next frame", detail: "Repeat for t + 1" },
            ],
          },
          {
            kind: "definitions",
            items: [
              {
                term: "Detection stage",
                detail:
                  "Stateless: each frame is processed independently by the pre-trained model.",
              },
              {
                term: "Filtering stage",
                detail:
                  "Per-class confidence thresholds decide which detections are trusted enough to track.",
              },
              {
                term: "Tracking stage",
                detail:
                  "Stateful: keeps the set of active tracks and links each frame's detections to them by box overlap.",
              },
            ],
          },
        ],
      },
      {
        id: "implementation",
        title: "How it works",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Detection",
                detail:
                  "A pre-trained Mask R-CNN with a ResNet50-FPN backbone and COCO weights predicts a bounding box, class label and confidence score for each object in a frame.",
              },
              {
                term: "Confidence thresholds",
                detail:
                  "Each class has its own threshold. A single global cut-off either drops weak but real detections or lets through noise, depending on the class.",
              },
              {
                term: "Intersection over Union",
                detail:
                  "IoU is the overlap of two boxes divided by their combined area. High IoU between boxes in consecutive frames suggests they are the same object.",
              },
              {
                term: "Greedy association",
                detail:
                  "Detections are matched to existing tracks in order of highest IoU first. Unmatched detections start new tracks.",
              },
            ],
          },
        ],
      },
      {
        id: "findings",
        title: "Evaluation & Limitations",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "Evaluation was qualitative, based on reviewing the annotated video output and tracking behaviour across consecutive frames. No quantitative tracking benchmarks were produced.",
            ],
          },
          {
            kind: "list",
            items: [
              "IoU-based matching relies on bounding-box overlap, making it vulnerable to occlusion, fast movement and changes in object position.",
              "The tracker does not use appearance features or a motion model to help recover object identities after missed detections.",
              "The pre-trained COCO model is limited to the object categories supported by its training dataset.",
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "portfolio-platform",
    number: "04",
    title: "Portfolio Platform",
    category: "Full-stack · Web engineering",
    summary:
      "Personal portfolio website (You are looking at it!) designed and built using Next.JS and Typescript with a custom design, structured project content accessible components and a server-side contact form.",
    contribution:
      "Designed and built end to end: design system, architecture, components, contact API, tests and deployment.",
    stack: ["Next.js", "TypeScript", "CSS Modules", "Zod", "Resend"],
    schematic: [
      "Typed content model",
      "Server Components",
      "Static generation",
      "Design tokens · CSS Modules",
      "Motion runtime",
      "Contact form · Zod",
      "Route handler",
      "Honeypot · rate limit",
      "Resend email",
      "CI · Playwright + axe",
    ],
    featured: false,
    glance: {
      context: "Independent project for personal branding",
      role: "Full-stack Developer & Designer",
      status: "Built and Deployed",
    },
    links: {
      repo: "https://github.com/durbAr404/portfolio-website", 
      demo: null,
    },
    gallery: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "I designed and developed this portfolio platform with a focus on maintainable frontend architecture, a consistent design system and structured content management.",
              "The site also incorporates accessibility checks, automated testing and a server-side contact workflow to demonstrate engineering practices beyond the visual interface.",
            ],
          },
          {
            kind: "cta",
            text: "Like this website?",
            link: { label: "Let's discuss more →", href: "/contact" },
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "architecture",
            caption:
              "Pages are static; only the contact form runs on the server",
            steps: [
              {
                label: "Typed content",
                detail: "/src/content: every claim in one place",
              },
              { label: "Server Components", detail: "Rendered at build time" },
              { label: "Static HTML", detail: "Served from Vercel's edge" },
              { label: "Contact form", detail: "Client validation (Zod)" },
              { label: "Route handler", detail: "Zod, honeypot, rate limit" },
              { label: "Resend", detail: "Email delivery" },
            ],
          },
          {
            kind: "architecture",
            caption: "Quality pipeline: runs on every push",
            steps: [
              { label: "Push", detail: "GitHub" },
              { label: "Type check", detail: "TypeScript strict mode" },
              {
                label: "Lint",
                detail: "ESLint, Next.js core-web-vitals rules",
              },
              { label: "Build", detail: "Static generation of every page" },
              {
                label: "End-to-end tests",
                detail: "Playwright across routes and themes",
              },
              { label: "Accessibility", detail: "axe checks on every page" },
            ],
          },
          {
            kind: "definitions",
            items: [
              {
                term: "Content layer",
                detail:
                  "Every public claim lives in typed objects under /src/content, reviewed in one place.",
              },
              {
                term: "Presentation layer",
                detail:
                  "Server Components render static HTML; design tokens drive both themes.",
              },
              {
                term: "Interaction layer",
                detail:
                  "A small framework-agnostic motion runtime (reveals, the 3D background, the terminal) that honours reduced-motion settings.",
              },
              {
                term: "Server layer",
                detail:
                  "One route handler for the contact form; secrets stay on the server.",
              },
            ],
          },
        ],
      },
      {
        id: "decisions",
        title: "Engineering decisions",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Custom CSS, no framework",
                detail:
                  "Design tokens as CSS custom properties, a few global primitives (buttons, chips, layout) and CSS Modules for components. Light and dark themes are just different token values.",
              },
              {
                term: "Server Components by default",
                detail:
                  "Page content is static HTML rendered at build time. Only the interactive pieces: navigation, theme switching, the contact form and the animations are client components.",
              },
              {
                term: "One dynamic route for projects",
                detail:
                  "Every case study renders from a typed object through /projects/[slug], statically generated at build time. Adding a project means adding data, not pages.",
              },
              {
                term: "No theme flash",
                detail:
                  "A tiny inline script applies the saved theme before first paint, so dark-mode visitors never see a white flash.",
              },
              {
                term: "Defence in depth on the contact form",
                detail:
                  "The same Zod schema validates on the client and the server, with a honeypot field, a minimum fill time and per-IP rate limiting before anything reaches the email provider.",
              },
            ],
          },
        ],
      },
      {
        id: "quality",
        title: "Testing & quality",
        blocks: [
          {
            kind: "list",
            items: [
              "TypeScript strict mode and ESLint using Next.js Core Web Vitals rules",
              "Playwright end-to-end tests covering page navigation, theme switching and form validation",
              "Automated accessibility checks using axe",
              "GitHub Actions workflow for type checking, linting, builds and automated tests",
              "Accessibility considerations including reduced-motion support, visible focus states and semantic page structure",
            ],
          },
        ],
      },
      {
        id: "status",
        title: "Status",
        blocks: [
          {
            kind: "note",
            text: "Built and Deployed on Vercel. The contact pipeline has been tested end to end against a stand-in for the email service; live delivery runs through Resend once the production API key is configured.",
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
