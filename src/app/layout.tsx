/**
 * Root layout: fonts, metadata, the no-flash theme script, header, footer,
 * and the page-transition controller. Wraps every page.
 */
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { MotionController } from "@/components/Motion";
import { Header } from "@/components/Header";
import { getSiteUrl, site } from "@/content/site";
import { fontVariables } from "./fonts";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/motion.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8e5e0" },
    { media: "(prefers-color-scheme: dark)", color: "#111213" },
  ],
};

/*
 * Before first paint: apply the saved theme (light by default) and enable entrance animations.
 * If the motion runtime hasn't started within 3s, hidden pre-animation states are dropped.
 */
const headScript = `(function(){var d=document.documentElement;try{d.dataset.theme=localStorage.getItem("theme")==="dark"?"dark":"light"}catch(e){}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){d.classList.add("motion-ready");setTimeout(function(){if(!window.__motion)d.classList.remove("motion-ready")},3000)}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-AU"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {/* Page-transition curtain, scroll reveals and scroll spy */}
        <MotionController />
        {/* Vercel Web Analytics (page views; only tracks in production) */}
        <Analytics />
      </body>
    </html>
  );
}