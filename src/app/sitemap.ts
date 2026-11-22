/**
 * sitemap.xml: lists every page and case study for search engines.
 */
import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { getSiteUrl, navigation } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  const pages = navigation.map((item) => ({
    url: `${base}${item.href === "/" ? "" : item.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const caseStudies = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...caseStudies];
}
