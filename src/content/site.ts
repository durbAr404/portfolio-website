/*
 * Site-wide identity and contact details.
 * `null` means "not supplied yet" — components hide anything that is null,
 * so nothing invented or broken ever reaches the live site.
 */

export const site = {
  name: "Sudipta Biswas Durbar",
  nameLines: ["Sudipta", "Biswas", "Durbar"],
  initials: "SBD",
  role: "AI Application Developer",
  /** Role line at the top of the homepage hero. */
  roleLine:
    "AI Application Developer | Software Engineer",
  headline:
    "I build AI-powered software through thoughtful system design and backend engineering.",
  intro:
    "Computer Science graduate with an AI major and hands-on experience through internships in AI workflow automation and research. I've developed AI applications, RAG systems, backend APIs and full-stack projects through academic, client-driven and independent work, with a focus on system design, implementation and testing.",
  description:
    "Sudipta Biswas Durbar — AI application developer building AI-powered applications, backend systems and full-stack software.",

  /** Shown as the badge in the hero. */
  availability: "Seeking Junior AI & Software Engineering Roles" as string | null,

  email: "sudipta.work.009@gmail.com" as string | null,
  linkedin: "https://www.linkedin.com/in/sudipta-biswas-durbar-9a48032ba" as
    string | null,
  github: "https://github.com/durbAr404" as string | null,
  repository: null as string | null, // this site's public repo URL

  resume: {
    href: "/resume/Sudipta-Biswas-Durbar-Resume.pdf",
    /** Resume buttons open this PDF in a new tab (public/resume/Sudipta-Biswas-Durbar-Resume.pdf). */
    available: false,
  },

  education: {
    institution: "La Trobe University, Australia",
    degree: "Bachelor of Computer Science (Artificial Intelligence)",
    result: "Distinction",
  },
} as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/technical-focus", label: "Technical Focus" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Opens the visitor's default email app with a new message to me, subject pre-filled. */
export const mailtoHref = site.email
  ? `mailto:${site.email}?subject=${encodeURIComponent("Hello Sudipta, reaching out from your portfolio")}`
  : null;
