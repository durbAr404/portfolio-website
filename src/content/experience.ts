import type { ExperienceEntry, ExperienceKind } from "./types";

/*
 * Experience, grouped and ordered for a technical recruiter:
 * technical → leadership → work → volunteering.
 * Internship and capstone wording comes from the role descriptions Sudipta supplied.
 * Non-technical roles describe transferable skills, not the day-to-day tasks of the job.
 */

export const experienceGroups: {
  kind: ExperienceKind;
  title: string;
  intro?: string;
}[] = [
  {
    kind: "technical",
    title: "Technical Experience",
    intro:
      "Both Internships and the Project Team Lead position ran in parallel during my final semester, July – October 2026, so the dates overlap.",
  },
  {
    kind: "leadership",
    title: "Leadership Experience",
  },
  {
    kind: "work",
    title: "Work Experience",
    intro:
      "Customer-facing work I've done alongside my degree. Different jobs, the same lessons: stay calm under pressure, communicate clearly, and be someone the team can rely on.",
  },
  {
    kind: "volunteering",
    title: "Volunteering",
  },
];

export const experience: ExperienceEntry[] = [
  /* ---------- Technical ---------- */
  {
    id: "ai-workflow-intern",
    kind: "technical",
    role: "AI Workflow Automation Developer",
    organisation: "La Trobe University",
    period: "Jul 2026 – Oct 2026",
    nature: "Internship · industry placement",
    summary:
      "Developed practical workflow automation solutions (each one designed for several specific tasks).",
    points: [
      "Designed and developed 30+ automation workflows using n8n across different recurring operational processes",
      "Integrated third-party APIs with authentication, data transformation and conditional logic.",
      "Built multi-step workflows connecting external services and structured data.",
      "Built workflows incorporating LLM agents to automate processes involving external services and structured information",
      "Worked with a wide range of n8n nodes and API integrations, troubleshooting workflow behaviour and integration issues",
      "Tested and refined workflows safely in sandbox based on requirements and technical feedback",
      "Collaborated with technical stakeholders to identify automation opportunities and turn requirements into practical workflow solutions",
    ],
    skills: [
      "n8n",
      "REST APIs",
      "API authentication",
      "LLM agents",
      "Data transformation",
      "JavaScript",
    ],
  },
  {
    id: "ai-research-intern",
    kind: "technical",
    role: "AI Research Project Intern",
    organisation: "La Trobe University",
    period: "Jul 2026 – Oct 2026",
    nature: "Internship · academic research",
    summary:
      "Researched the design of an LLM-based, service-agnostic network agent for autonomous coordination between heterogeneous services.",
    points: [
      "Investigated LLM-based agents, autonomous service coordination, machine-to-machine communication and distributed systems",
      "Reviewed existing research papers to identify limitations in coordinating heterogeneous services",
      "Designed a proposed agnostic network-agent architecture using an LLM reasoning layer to interpret requests and coordinate communication between services without service-specific integration logic",
      "Explored the concept of integrating the system with Dockerised applications and Prometheus-based monitoring and logging",
      "Developed a research methodology and proposed evaluation criteria for coordination effectiveness, reliability and adaptability",
      "Documented the proposed architecture and research direction under academic supervision.",
    ],
    skills: [
      "LLMs",
      "AI agents",
      "Ollama",
      "Distributed systems",
      "Docker",
      "Prometheus",
      "Research methodology",
    ],
  },

  {
    id: "capstone-lead",
    kind: "technical",
    role: "Project Team Lead & AI Developer",
    organisation: "La Trobe University · Capstone project",
    period: "Jul 2026 – Oct 2026",
    nature: "Capstone Project",
    summary:
      "Led a client-driven project developing an AI-powered assistant that helps students and staffs search and understand university policy documents.",
    points: [
      "Translated client and stakeholder requirements into system architecture, technical decisions and implementation priorities",
      "Developed an end-to-end RAG pipeline over 215 official university policy documents",
      "Combined Qdrant semantic retrieval (BAAI/bge-m3 embeddings) with SQLite FTS5 keyword search, Reciprocal Rank Fusion and reranking",
      "Implemented evidence, grounding and citation validation so every answer stays traceable to the policy it came from",
      "Integrated DeepSeek as the primary LLM, with Gemini and Claude as fallback providers",
      "Built backend functionality in Python, FastAPI and SQLAlchemy: authentication, role-based access, conversation management, audit logging and health monitoring",
      "Implemented technical testing, usability validation, documentation, handover reports and final delivery",
      "Conducted usability testing with 20+ real users at the university's 'CSIT Capstone Project Usability Trial' event, and improved the system based on user feedbacks.",
    ],
    skills: [
      "Team leadership",
      "Python",
      "FastAPI",
      "Qdrant",
      "RAG",
      "Stakeholder management",
    ],
    related: {
      label: "Read the case study",
      href: "/projects/policy-db-assistant",
    },
  },
  
  /* ---------- Leadership ---------- */

  {
    id: "student-mentor",
    kind: "leadership",
    role: "Student Mentor",
    organisation: "La Trobe Leaders Program",
    period: "Feb 2025 – Apr 2025",
    nature: "Voluntary",
    summary:
      "Mentored new students through their first weeks of university life.",
    points: [
      "Supported new students as they transitioned into university life",
      "Helped students navigate university resources and find relevant support.",
      "Facilitated group discussions and one-on-one check-ins for peer learning",
      "Strengthened leadership skills by mentoring diverse student cohorts",
    ],
  },

  /* ---------- Work ---------- */
  {
    id: "mcec",
    kind: "work",
    role: "Guest Services Team Member",
    organisation: "Melbourne Convention and Exhibition Centre",
    period: "Jun 2024 – Present",
    summary:
      "Front-of-house work across three roles at a large convention and exhibition venue, where every event brings a new crowd, a new layout and a new set of problems to solve.",
    roles: [
      {
        title: "Customer Service Assistant",
        period: "Jun 2024 – Present",
        points: [
          "Assisted visitors with enquiries, directions and general event information.",
          "Resolved customer concerns while maintaining a positive guest experience.",
          "Managed busy visitor areas during high-attendance events.",
        ],
      },
      {
        title: "Food and Beverage Attendant",
        period: "Dec 2024 – Present",
        points: [
          "Delivered fast, accurate and friendly service when large crowds arrive at once",
          "Coordinated with different teams to maintain service flow.",
          "Followed food safety and hygiene procedures along with maintaining RSA issues.",
        ],
      },
      {
        title: "Retail Attendant",
        period: "Feb 2025 – Dec 2025",
        points: [
          "Assisted customers with product enquiries and purchases.",
          "Processed transactions and maintained organised stock displays.",
          "Took ownership of my area so the team can rely on it running smoothly",
        ],
      },
    ],
    points: [],
  },
  {
    id: "security",
    kind: "work",
    role: "Security Guard",
    organisation: "Major events",
    period: "Nov 2025 – Present",
    summary:
      "Kept people safe at large public events, where staying alert and composed matters most.",
    points: [
      "Monitored entry points and crowds so events ran safely and smoothly",
      "Stayed alert and composed through long shifts, and responded calmly when situations escalated",
      "Communicated clearly with event staff, other guards and members of the public",
      "Followed procedures precisely while using judgement in situations no procedure covers",
    ],
  },

  {
    id: "strandbags",
    kind: "work",
    role: "Sales Assistant",
    organisation: "Strandbags",
    period: "Oct 2025 – Feb 2026",
    points: [
      "Built quick rapport with customers and helped them find products that suited their needs",
      "Processed sales and returns accurately at the register",
      "Kept displays and stock areas organised and presentable during busy trading",
    ],
  },
  {
    id: "coles",
    kind: "work",
    role: "Store Team Member",
    organisation: "Coles Group",
    period: "Nov 2024 – Mar 2025",
    points: [
      "Served customers at the checkout and on the floor, answering questions quickly and politely",
      "Restocked shelves and rotated stock to keep the store well supplied and presentable",
      "Worked reliably as part of a large team across fast-paced shifts",
    ],
  },
  {
    id: "mcdonalds",
    kind: "work",
    role: "Crew Member",
    organisation: "McDonald's",
    period: "Apr 2024 – Jun 2024",
    points: [
      "Took orders and served customers quickly and accurately during peak rushes",
      "Followed food safety and hygiene procedures consistently",
      "Communicated constantly with the crew to keep orders moving",
    ],
  },

  /* ---------- Volunteering ---------- */
  {
    id: "leaders-volunteer",
    kind: "volunteering",
    role: "Volunteer and Event Crew",
    organisation: "La Trobe University",
    period: "Throughout My University Life",
    points: [
      "Volunteered at a range of university events, helping them run smoothly for students and visitors",
      "Assisted with orientation programs for new students",
      "Supported student participation and engagement",
      "Gained teamwork and event coordination experience",
    ],
  },
  {
    id: "peer-tutor",
    kind: "volunteering",
    role: "Peer Tutor",
    organisation: "La Trobe University",
    period: "Throughout My University Life",
    points: [
      "Tutored junior students on a voluntary basis", 
      "Helped juniors in different subjects - maths, data science, statistics, AI fundamentals",
      "Explaining concepts in ways that made sense to them",
    ],
  },
  {
    id: "nature-club",
    kind: "volunteering",
    role: "Volunteer and Event Crew",
    organisation: "Notre Dame Nature Study Club",
    period: "Oct 2020 – Oct 2022",
    points: [
      "Took part in club activities promoting environmental awareness",
      "Played a key role in organising and running the 12th National Nature Summit",
      "Supported participant coordination and session operations during the summit",
      "Contributed to outreach and education on sustainability",
    ],
  },
];
