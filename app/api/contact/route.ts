import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { allowRequest, clientKey, storeSubmission } from "@/lib/submissions";

/**
 * Contact endpoint.
 * - Validates every field with the shared Zod schema.
 * - Writes each message to ./data/contact.jsonl on the server.
 * - Forwards to CONTACT_WEBHOOK_URL when that server-only variable is set.
 * Nothing is sent by email until the owner connects a provider.
 */

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!allowRequest(`contact:${clientKey(request)}`)) {
    return NextResponse.json(
      { ok: false, message: "Too many messages from this connection. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The message could not be read. Please try again." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the details in the form and try again.",
      },
      { status: 422 },
    );
  }

  const { name, email, topic, message, website } = parsed.data;

  if (website) {
    // Honeypot triggered. Report success without storing anything.
    return NextResponse.json({ ok: true, stored: false, forwarded: false });
  }

  const result = await storeSubmission("contact", { name, email, topic, message });

  if (!result.stored && !result.forwarded) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "The message could not be saved on the server. Please try again in a moment.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, ...result });
}
