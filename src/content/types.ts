/*
 * Content model. Pages render ONLY from these typed objects, so every public claim
 * lives in /src/content and can be reviewed in one place.
 */

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectBlock =
  | { kind: "text"; paragraphs: string[] }
  | { kind: "list"; items: string[] }
  | { kind: "definitions"; items: { term: string; detail: string }[] }
  | {
      kind: "architecture";
      caption: string;
      steps: { label: string; detail?: string }[];
    }
  | {
      kind: "table";
      caption: string;
      columns: [string, string];
      rows: [string, string][];
      note?: string;
    }
  | { kind: "stack"; groups: { label: string; items: string[] }[] }
  | { kind: "note"; text: string }
  | { kind: "cta"; text: string; link: { label: string; href: string } }
  | { kind: "image"; image: ImageAsset; caption?: string };

export type ProjectSection = {
  id: string;
  title: string;
  blocks: ProjectBlock[];
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  /** One sentence. Used on cards, metadata and Open Graph. */
  summary: string;
  /** What I personally did — one or two sentences for listings. */
  contribution: string;
  /** Key technologies shown on listings (keep to ~5). */
  stack: string[];
  /** Short labels drawn as a pipeline on listings — a real, simplified view of the system. */
  schematic: string[];
  featured: boolean;
  glance: {
    context: string;
    role: string;
    status: string;
  };
  links: { repo: string | null; demo: string | null };
  cover?: ImageAsset;
  /**
   * Screenshot slots for the case-study carousel. Each `file` is looked up in
   * public/projects/<slug>/ as .png, .jpg or .webp; a missing file shows a placeholder.
   */
  gallery: { file: string; caption: string }[];
  sections: ProjectSection[];
};

export type ExperienceKind =
  "technical" | "leadership" | "work" | "volunteering";

export type ExperienceEntry = {
  id: string;
  kind: ExperienceKind;
  role: string;
  organisation: string;
  /** Omitted when the dates aren't confirmed. */
  period?: string;
  nature?: string;
  /** Several roles held with the same organisation (shown as a sub-list). */
  roles?: { title: string; period: string; points?: string[] }[];
  summary?: string;
  points: string[];
  /** Technologies or skills shown as tags. */
  skills?: string[];
  /** Shown in a lighter, shorter form. */
  compact?: boolean;
  /** Related project or page on this site. */
  related?: { label: string; href: string };
};

export type FocusArea = {
  number: string;
  slug: string;
  title: string;
  summary: string;
  practice: string[];
  learning?: string[];
  technologies: string[];
  evidence: { label: string; href: string }[];
};
