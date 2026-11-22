/**
 * Resume button: opens the PDF in public/resume in a new tab.
 */
import { site } from "@/content/site";
import { ArrowUpRight } from "./icons";

export function ResumeLink({
  className = "btn btn-resume",
  label = "Resume",
}: {
  className?: string;
  label?: string;
}) {
  if (!site.resume.available) return null;
  return (
    <a
      href={site.resume.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
      <ArrowUpRight size={16} />
      <span className="vh"> (PDF, opens in a new tab)</span>
    </a>
  );
}
