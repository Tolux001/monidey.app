import { NextResponse } from "next/server";
import { earlyAccessSchema } from "@/lib/validation";
import { allowRequest, clientKey, storeSubmission } from "@/lib/submissions";

/**
 * Early access endpoint.
 * Same approach as the contact route: validate, record to ./data, and
 * forward to EARLY_ACCESS_WEBHOOK_URL when the owner sets it.
 */

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!allowRequest(`early-access:${clientKey(request)}`)) {
    return NextResponse.json(
      { ok: false, message: "Too many requests from this connection. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The request could not be read. Please try again." },
      { status: 400 },
    );
  }

  const parsed = earlyAccessSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the details in the form and try again.",
      },
      { status: 422 },
    );
  }

  const { name, email, country, goal, website } = parsed.data;

  if (website) {
    return NextResponse.json({ ok: true, stored: false, forwarded: false });
  }

  const result = await storeSubmission("early-access", {
    name,
    email,
    country: country || null,
    goal,
  });

  if (!result.stored && !result.forwarded) {
    return NextResponse.json(
      {
        ok: false,
        message: "The request could not be saved on the server. Please try again in a moment.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, ...result });
}
