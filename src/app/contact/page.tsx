/**
 * Contact page (/contact): the contact form plus direct email, LinkedIn and GitHub links.
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  ArrowUpRight,
  Briefcase,
  Code,
  FileText,
  Mail,
} from "@/components/icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { mailtoHref, site } from "@/content/site";
import styles from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about AI engineering, backend or full-stack software roles.`,
  alternates: { canonical: "/contact" },
};

type Channel = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external: boolean;
};

export default function ContactPage() {
  const channels = [
    site.email && {
      label: "Email",
      value: site.email,
      href: mailtoHref!,
      icon: <Mail size={20} />,
      external: false,
    },
    site.linkedin && {
      label: "LinkedIn",
      value: "sudipta-biswas-durbar",
      href: site.linkedin,
      icon: <Briefcase size={20} />,
      external: true,
    },
    site.github && {
      label: "GitHub",
      value: site.github.replace(/^https?:\/\/(www\.)?github\.com\//, "@"),
      href: site.github,
      icon: <Code size={20} />,
      external: true,
    },
    site.resume.available && {
      label: "Resume",
      value: "View Resume",
      href: site.resume.href,
      icon: <FileText size={20} />,
      external: true,
    },
  ].filter(Boolean) as Channel[];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s start a <em>conversation</em>.
          </>
        }
        lede="Hiring for an AI, backend or full-stack role, or want to talk about something I've built? Send a message and let's have a chat."
      />
      <div className={`wrap ${styles.layout}`}>
        <aside
          className={styles.aside}
          aria-label="Other ways to reach me"
          data-reveal="up"
        >
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Reach me directly</h2>
            <ul role="list" className={styles.channels}>
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className={styles.channel}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className={styles.channelIcon} aria-hidden="true">
                      {c.icon}
                    </span>
                    <span className={styles.channelText}>
                      <span className={styles.channelLabel}>{c.label}</span>
                      <span className={styles.channelValue}>{c.value}</span>
                    </span>
                    <ArrowUpRight size={18} className={styles.channelArrow} />
                    {c.external && (
                      <span className="vh"> (opens in a new tab)</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Good reasons to get in touch</h2>
            <ul role="list" className={styles.reasons}>
              <li>
                Junior roles in AI, backend or full-stack
                engineering
              </li>
              <li>A problem that RAG, LLM agents or automation could solve</li>
              <li>Questions about my project or case study</li>
            </ul>
          </div>
        </aside>
        <div
          className={styles.formCol}
          data-reveal="up"
          style={{ ["--d" as string]: 1 }}
        >
          <div className={styles.formCard}>
            <h2 className={styles.cardTitle}>Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
