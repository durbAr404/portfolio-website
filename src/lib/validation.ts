import { z } from "zod";

/*
 * One schema, used by both the browser (instant feedback) and the API route (the real gate).
 * The client copy is a convenience; the server never trusts it.
 */

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .optional()
    .default("");

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  jobTitle: optionalText(120, "Job title"),
  organisation: optionalText(120, "Organisation"),
  subject: optionalText(150, "Subject"),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** Anti-spam fields sent alongside the form. Not part of the message itself. */
export const contactMetaSchema = z.object({
  /** Honeypot: hidden from people, often filled by bots. Must be empty. */
  website: z.string().optional().default(""),
  /** When the form was rendered (ms since epoch). Submissions faster than a human can type are dropped. */
  startedAt: z.number().int().nonnegative().optional(),
});

export const MIN_FILL_TIME_MS = 3000;

export function fieldErrors(
  error: z.ZodError<ContactInput>,
): Partial<Record<ContactField, string>> {
  const flat = z.flattenError(error).fieldErrors as Partial<
    Record<ContactField, string[]>
  >;
  const out: Partial<Record<ContactField, string>> = {};
  for (const key of Object.keys(flat) as ContactField[]) {
    const first = flat[key]?.[0];
    if (first) out[key] = first;
  }
  return out;
}
