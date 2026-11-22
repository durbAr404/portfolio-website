/**
 * Per-project social share image, generated at build time for each case study.
 */
import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project case study";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/* A share card per case study, so links posted on LinkedIn show the project itself. */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#1B1C1E",
        color: "#F2F1EE",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          color: "#A7A9AE",
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        <span>Case study {p?.number ?? ""}</span>
        <span style={{ color: "#FF5A4D" }}>{site.name}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          {p?.title ?? site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            height: 6,
            width: 140,
            background: "#C8231B",
          }}
        />
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 28,
            color: "#A7A9AE",
            maxWidth: 980,
          }}
        >
          {p?.category ?? ""}
        </div>
      </div>
    </div>,
    size,
  );
}
