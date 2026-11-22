/**
 * Sends contact-form messages through the Resend API. Server-only: reads
 * RESEND_API_KEY and CONTACT_TO_EMAIL from environment variables.
 */
import "server-only";
import { Resend } from "resend";
import type { ContactData } from "./validation";

export class EmailNotConfiguredError extends Error {}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip line breaks so user input can't add extra email headers via the subject. */
function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendContactEmail(data: ContactData) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  if (!apiKey || !to)
    throw new EmailNotConfiguredError(
      "RESEND_API_KEY and CONTACT_TO_EMAIL must be set.",
    );

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Job title / occupation", data.jobTitle || "—"],
    ["Organisation", data.organisation || "—"],
    ["Subject", data.subject || "—"],
  ];

  const subject = singleLine(
    `Portfolio enquiry: ${data.subject || `message from ${data.name}`}`,
  ).slice(0, 200);

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`;

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#17191d">
      <table style="border-collapse:collapse;margin-bottom:16px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:4px 16px 4px 0;color:#666d78">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <div style="white-space:pre-wrap;border-top:1px solid #ddd;padding-top:16px">${escapeHtml(data.message)}</div>
    </div>`;

  const resend = new Resend(apiKey);
  const { data: result, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: data.email, // reply goes to the visitor; we never send *as* them
    subject,
    text,
    html,
  });
  if (error) throw new Error(`Resend error: ${error.name} — ${error.message}`);
  return result;
}
