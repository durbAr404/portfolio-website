/**
 * POST /api/contact: the contact form endpoint.
 * Checks the origin and content type, validates the body with Zod, drops honeypot
 * submissions, then sends the message through Resend (src/lib/email.ts).
 * Runs on the server only, so the Resend API key never reaches the browser.
 */
import { NextResponse, type NextRequest } from "next/server";
import { EmailNotConfiguredError, sendContactEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import {
  contactMetaSchema,
  contactSchema,
  fieldErrors,
  MIN_FILL_TIME_MS,
} from "@/lib/validation";

const MAX_BODY_BYTES = 20_000;

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function clientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  // 1. Same-origin only: the form lives on this site, nothing else should post here.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return json(
      { ok: false, error: "Cross-origin requests are not allowed." },
      403,
    );
  }

  // 2. Cheap size and type checks before parsing anything.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "Expected JSON." }, 415);
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES)
    return json({ ok: false, error: "Message too large." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid JSON." }, 400);
  }

  // 3. Spam signals. Respond as if successful so bots learn nothing.
  const meta = contactMetaSchema.safeParse(body);
  if (meta.success) {
    const tooFast =
      meta.data.startedAt !== undefined &&
      Date.now() - meta.data.startedAt < MIN_FILL_TIME_MS;
    if (meta.data.website || tooFast) return json({ ok: true });
  }

  // 4. Validate the actual message.
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fields: fieldErrors(parsed.error),
      },
      400,
    );
  }

  // 5. Rate limit per IP (only valid messages count against the limit).
  const limit = await rateLimit(clientIp(request));
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "Too many messages. Please try again in a few minutes.",
      },
      429,
    );
  }

  // 6. Deliver.
  try {
    await sendContactEmail(parsed.data);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof EmailNotConfiguredError) {
      console.error("[contact] Email delivery not configured:", error.message);
      return json(
        {
          ok: false,
          error: "The contact form is temporarily unavailable.",
        },
        503,
      );
    }
    console.error("[contact] Delivery failed:", error);
    return json(
      {
        ok: false,
        error: "Your message couldn't be sent. Please try again in a moment.",
      },
      502,
    );
  }
}
