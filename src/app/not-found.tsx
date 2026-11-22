/**
 * 404 page, shown for any unknown route.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="Error 404"
      title={
        <>
          This page doesn&apos;t <em>exist</em>.
        </>
      }
      lede="The link may be out of date, or the address mistyped."
    >
      <div style={{ display: "flex", gap: "var(--s-3)", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/projects" className="btn">
          See projects
        </Link>
      </div>
    </PageHeader>
  );
}
