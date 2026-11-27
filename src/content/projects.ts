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
    title: "Phoneme Activity Builder",
    category: "Full-stack Application · Speech Pathology Education",
    summary:
      "A full-stack educational application for speech-pathology educators to create interactive phoneme activities, including Wordle-style games and word searches. It combines a React interface, structured REST APIs and database-backed activity management.",
    contribution:
      "End-to-end full-stack development · API design · Database modelling · Testing",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Playwright"],
    schematic: [
      "Educator in the browser",
      "Next.js UI · React",
      "Activity builder",
      "17 REST API routes",
      "Zod validation",
      "Activity generation logic",
      "Consistent error handling",
      "Prisma ORM · 9 models",
      "SQLite",
      "Docker · Vercel",
    ],
    featured: true,
    glance: {
      context: "This project was developed for speech pathology educators in Health Science Department, La Trobe University",
      role: "Full-stack developer · End-to-end implementation", 
      status: "Live on Vercel",
    },
    links: {
      repo: "https://github.com/durbAr404/phoneme-studio",
      // "View demo" button: when a live demo is ready, put its URL on the
      // line below and uncomment it, then delete the "demo: null" line.
      // demo: "https://your-demo-url.example",
      demo: "https://phoneme-studio.vercel.app",
    },
    gallery: [
      // { file: "screenshot-01", caption: "Dashboard and activity metrics" },
      // { file: "screenshot-02", caption: "Building a new activity" },
      // { file: "screenshot-03", caption: "Wordle-style phoneme puzzle" },
      // { file: "screenshot-04", caption: "Word search activity" },
      // { file: "screenshot-05", caption: "Lighthouse or JMeter results" },
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            kind: "text",
            paragraphs: [
              "Phoneme Activity Builder is an educational application that allows speech-pathology educators to create and use two types of interactive phoneme activities: a Wordle-style guessing game and a word search.",
            ],
          },
          {
            kind:"note",
            text:"It is designed as a learning resource and makes no clinical claims. The application has not undergone clinical validation."
          }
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
                label: "Application",
                items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
              },
              { label: "Data", items: ["Prisma", "SQLite", "Zod"] },
              { label: "Delivery", items: ["Docker", "Vercel"] },
              {
                label: "Testing",
                items: ["Playwright", "JMeter", "Lighthouse"],
              },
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
              "The application uses a single Next.js codebase for both the user interface and backend API. API requests pass through Zod validation before reaching the application logic and database, while a consistent error-handling structure provides predictable responses to the frontend.",
            ],
          },
          {
            kind: "architecture",
            caption: "Request flow: one Next.js app for interface and API",
            steps: [
              {
                label: "Browser",
                detail: "Educator builds or plays an activity",
              },
              { label: "Next.js UI", detail: "React components, App Router" },
              { label: "API routes", detail: "17 REST endpoints" },
              { label: "Validation", detail: "Zod schema on every route" },
              {
                label: "Application logic",
                detail: "Activity generation and management",
              },
              {
                label: "Error handling",
                detail: "Consistent API error responses",
              },
              { label: "Prisma ORM", detail: "9 models" },
              { label: "SQLite", detail: "Persistent storage" },
            ],
          },
          {
            kind: "architecture",
            caption: "Quality and delivery: how it was checked and shipped",
            steps: [
              {
                label: "End-to-end tests",
                detail:
                  "4 Playwright tests: CRUD, activity generation, dashboard metrics",
              },
              {
                label: "Load testing",
                detail:
                  "Apache JMeter, staged loads labelled up to 1,000 users",
              },
              {
                label: "Audits",
                detail: "Lighthouse on the Docker production build",
              },
              {
                label: "Container",
                detail: "Docker image with an HTTP 200 health check",
              },
              { label: "Hosting", detail: "Deployed on Vercel" },
            ],
          },
          {
            kind: "definitions",
            items: [
              {
                term: "Interface",
                detail:
                  "React components for building activities, playing them and viewing dashboard metrics.",
              },
              {
                term: "API contract",
                detail:
                  "17 REST routes. Input is validated with Zod at the edge, so application logic only ever sees well-formed data.",
              },
              {
                term: "Domain logic",
                detail:
                  "Database-backed generation and management of the two activity types: Wordle-style puzzles and word searches.",
              },
              {
                term: "Data layer",
                detail:
                  "Prisma with 9 models on SQLite — typed queries, one schema file as the source of truth.",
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
                term: "Data model",
                detail:
                  "9 Prisma models supporting database-backed activity generation and management.",
              },
              {
                term: "API",
                detail:
                  "17 REST API routes, each validating its input with Zod and returning errors in a consistent format.",
              },
              {
                term: "Containerisation",
                detail:
                  "Docker image with a health check that returns HTTP 200.",
              },
              {
                term: "End-to-end tests",
                detail:
                  "4 Playwright tests covering CRUD, activity generation and dashboard metrics.",
              },
              { term: "Hosting", detail: "Deployed on Vercel." },
            ],
          },
        ],
      },
      {
        id: "evaluation",
        title: "Performance testing",
        blocks: [
          {
            kind: "table",
            caption: "Apache JMeter: local load test",
            columns: ["Metric", "Result"],
            rows: [
              ["Load profile", "Staged load profiles; highest configured load labelled up to 1,000 users"],
              ["Samples", "6,165"],
              ["Failures (JMeter-reported)", "0%"],
              ["Average response time", "7,553.54 ms"],
              ["Test duration", "102.3 s"],
              ["Throughput", "≈ 60.26 requests/s"],
            ],
          },
          {
            kind:"note",
            text:"Run against a local build under heavy concurrent load. The result shows the app stayed error-free under that load while response times rose sharply. It is not a claim about production capacity.",
          },
          {
            kind: "table",
            caption: "Lighthouse - Docker production build",
            columns: ["Category", "Score"],
            rows: [
              ["Performance", "90"],
              ["Accessibility", "100"],
              ["Best Practices", "100"],
              ["SEO", "100"],
            ],
          },
          {
            kind:"note",
            text:"Measured against the Docker-based production build, not the live Vercel deployment.",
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
              "The four Playwright end-to-end tests cover core workflows but do not provide comprehensive test coverage.",
              "The load test recorded a relatively high average response time, indicating room for backend and application performance optimisation.",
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
