"use client";

/**
 * Client wrappers around the motion runtime in src/motion: the page-transition
 * curtain, scroll reveals, reading progress bar and the background starfield.
 */
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  bgField,
  curtain,
  readingProgress,
  reveals,
  scrollSpy,
  stackCards,
} from "@/motion";
import { navigation } from "@/content/site";

function titleFor(path: string) {
  if (path.startsWith("/projects/")) return "Case study";
  return navigation.find((n) => n.href === path)?.label ?? "Hello";
}

/** Runs the page transition, entrance animations, stacking cards and scroll spy on every page. */
export function MotionController() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else {
      curtain(titleFor(path));
      if (!window.location.hash)
        window.scrollTo({ top: 0, behavior: "instant" });
    }
    const offs = [reveals(document), stackCards(document), scrollSpy(document)];
    return () => offs.forEach((f) => f());
  }, [path]);
  return (
    <div className="curtain" aria-hidden="true">
      <span className="curtain-title" />
    </div>
  );
}

export function ReadingProgress({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? readingProgress(ref.current) : undefined), []);
  return (
    <div ref={ref} className={className} aria-hidden="true" data-progress />
  );
}

/**
 * The fixed "Warp jump" starfield behind the whole site: stars drift toward the
 * viewer, the pointer adds parallax, and clicking empty space triggers a warp
 * burst. Signal ribbons run across the top band. See bgField in src/motion.
 */
export function BackgroundField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? bgField(ref.current) : undefined), []);
  return <canvas ref={ref} className="bg-field" aria-hidden="true" />;
}
