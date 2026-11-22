
import type { FocusArea } from "./types";

/*
 * Technical Focus — seven areas connected to project and internship evidence.
 *
 * practice = technologies and concepts applied in projects or internships
 * learning = areas currently being explored and developed
 * evidence = links to relevant projects or experience
 *
 * Research and proposed architectures are identified separately from
 * implemented software and workflows.
 */

const PDB = {
  label: "Policy DB Assistant",
  href: "/projects/policy-db-assistant",
};

const PAB = {
  label: "Phoneme Activity Builder",
  href: "/projects/phoneme-activity-builder",
};

const VOD = {
  label: "Video Object Detection",
  href: "/projects/video-object-detection-tracking",
};

const WEB = {
  label: "Portfolio Platform",
  href: "/projects/portfolio-platform",
};

const EXP = {
  label: "Internships",
  href: "/experience",
};

export const focusAreas: FocusArea[] = [
  /* 01 ---------------------------------------------------------------- */
  {
    number: "01",
    slug: "ai-applications",
    title: "AI Application Development",
    summary:
      "Building applications around language models, with attention to how models are integrated, how responses are grounded in information and how applications handle unreliable or insufficient outputs.",
    practice: [
      "Integrated multiple LLM providers using an ordered fallback chain (DeepSeek → Gemini → Claude)",
      "Designed prompts and response flows for source-supported answers",
      "Implemented grounding checks and insufficient-evidence handling",
      "Integrated model responses into a university policy assistant",
      "Explored local language models with Ollama as part of a research project",
    ],
    learning: [
      "Evaluating LLM applications through response quality, factual grounding, tracing and regression testing",
      "Understanding LLMOps, including model monitoring, inference latency and cost optimisation",
    ],
    technologies: ["Python", "DeepSeek", "Gemini", "Claude", "Ollama"],
    evidence: [PDB, EXP],
  },

  /* 02 ---------------------------------------------------------------- */
  {
    number: "02",
    slug: "retrieval-rag",
    title: "Retrieval-Augmented Generation",
    summary:
      "Connecting document retrieval with language models so applications can answer questions using relevant source material rather than relying solely on model knowledge.",
    practice: [
      "Developed a RAG pipeline covering 215+ university policy documents",
      "Generated semantic embeddings using BAAI/bge-m3 and stored vectors in Qdrant",
      "Implemented keyword retrieval using SQLite FTS5",
      "Combined semantic and keyword results using Reciprocal Rank Fusion",
      "Applied reranking and citation validation to improve the relevance and traceability of retrieved information",
    ],
    learning: [
      "Evaluating retrieval quality using Recall@K, MRR and other retrieval metrics",
      "Assessing answer faithfulness, relevance and grounding using evaluation datasets",
      "Exploring retrieval strategies, chunking approaches and reranking techniques",
    ],
    technologies: [
      "Python",
      "Qdrant",
      "SQLite FTS5",
      "BAAI/bge-m3",
      "RAG",
    ],
    evidence: [PDB],
  },

  /* 03 ---------------------------------------------------------------- */
  {
    number: "03",
    slug: "agents-automation",
    title: "AI Agents & Automation",
    summary:
      "Automating multi-step processes by connecting APIs, external services and language models, alongside research into agent-based coordination of heterogeneous services.",
    practice: [
      "Developed 30+ n8n workflows for recurring operational processes",
      "Integrated LLM-based steps into selected automation workflows",
      "Connected third-party APIs using authentication, conditional logic and data transformation",
      "Investigated a proposed agnostic network agent based on LLMs for dynamically coordinating heterogeneous services",
      "Explored the proposed architecture and its potential application to service coordination",
    ],
    learning: [
      "Understanding agent orchestration, tool calling, state management and multi-step execution",
      "Evaluating workflow reliability, failure handling and the limits of autonomous agents",
    ],
    technologies: [
      "n8n",
      "REST APIs",
      "JavaScript",
      "LLM Agents",
      "Ollama",
      "Docker",
    ],
    evidence: [EXP],
  },

  /* 04 ---------------------------------------------------------------- */
  {
    number: "04",
    slug: "backend",
    title: "Backend, APIs & System Design",
    summary:
      "Developing the server-side foundations of applications through API design, authentication, data modelling and integration, while exploring how larger systems are structured and scaled.",
    practice: [
      "Developed REST APIs using FastAPI and Next.js route handlers, including 17 API routes in one project",
      "Implemented request validation using Zod and structured schemas",
      "Worked with JWT authentication, role-based access and Argon2id password hashing",
      "Modelled relational data using SQLAlchemy and Prisma",
      "Connected backend services with databases, retrieval components and external model providers",
      "Worked with application health endpoints and audit logging",
    ],
    learning: [
      "Implementing system design concepts such as caching, message queues, load balancing, replication and fault tolerance",
      "Understanding distributed systems, database architecture and the infrastructure behind large-scale applications",
      "Learning how major cloud providers and technology companies design and operate large computing environments",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "TypeScript",
      "Prisma",
      "Zod",
      "SQLite",
    ],
    evidence: [PDB, PAB, WEB],
  },

  /* 05 ---------------------------------------------------------------- */
  {
    number: "05",
    slug: "full-stack",
    title: "Full-stack Development",
    summary:
      "Building web applications from user interfaces to backend integration, with attention to responsive design, usability and how different parts of an application work together.",
    practice: [
      "Developed full-stack applications using Next.js, React and TypeScript",
      "Built interactive interfaces and reusable frontend components",
      "Connected frontend features to backend APIs and database-backed functionality",
      "Implemented forms, user interactions and client-side validation",
      "Created responsive layouts using HTML, CSS and JavaScript",
    ],
    learning: [
      "Improving frontend architecture, state management and component design",
      "Exploring accessibility, browser performance and more effective frontend testing",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    evidence: [PAB, WEB],
  },

  /* 06 ---------------------------------------------------------------- */
  {
    number: "06",
    slug: "testing-delivery",
    title: "Testing, Quality & Delivery",
    summary:
      "Checking application quality through automated testing, performance evaluation, usability feedback and deployment, rather than relying only on whether features work during development.",
    practice: [
      "Wrote end-to-end tests using Playwright",
      "Performed load testing with JMeter using staged virtual-user loads",
      "Ran Lighthouse audits to assess performance, accessibility and best practices",
      "Participated in usability testing with more than 20 university participants",
      "Configured Docker containers with health checks and deployed applications to Vercel",
      "Configured GitHub Actions CI workflows for the portfolio platform",
    ],
    learning: [
      "Strengthening unit and integration testing practices with pytest",
      "Learning cloud deployment, CI/CD, container orchestration and infrastructure monitoring",
      "Understanding data centre architecture, server and GPU infrastructure, networking and distributed storage",
    ],
    technologies: [
      "Playwright",
      "JMeter",
      "Lighthouse",
      "Docker",
      "GitHub Actions",
      "Vercel",
    ],
    evidence: [PAB, PDB, WEB],
  },

  /* 07 ---------------------------------------------------------------- */
  {
    number: "07",
    slug: "computer-vision",
    title: "Computer Vision & Machine Learning",
    summary:
      "Applying computer vision models to detect and track objects in video, while examining model behaviour, tracking consistency and limitations in challenging scenes.",
    practice: [
      "Applied Mask R-CNN with a ResNet50-FPN backbone and COCO weights for object detection",
      "Implemented IoU-based multi-object tracking to maintain object identities across frames",
      "Used class-specific confidence thresholds to control detection behaviour",
      "Analysed detection and tracking failures across challenging video scenes",
    ],
    learning: [
      "Exploring tracking evaluation metrics such as MOTA and IDF1",
      "Learning more about model evaluation, optimisation and GPU-based inference",
    ],
    technologies: [
      "Python",
      "Mask R-CNN",
      "ResNet50-FPN",
      "COCO",
    ],
    evidence: [VOD],
  },
];
