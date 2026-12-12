import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Submissions are written to ./data on the server as JSON lines.
 * Set CONTACT_WEBHOOK_URL (or EARLY_ACCESS_WEBHOOK_URL) to forward each
 * submission to an email provider, CRM or automation service.
 * Keep that value server-side only. Never use a NEXT_PUBLIC_ variable.
 */

export type SubmissionResult = {
  stored: boolean;
  forwarded: boolean;
};

export async function storeSubmission(
  kind: "contact" | "early-access",
  payload: Record<string, unknown>,
): Promise<SubmissionResult> {
  const record = { ...payload, receivedAt: new Date().toISOString() };
  let stored = false;

  try {
    const directory = path.join(process.cwd(), "data");
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, `${kind}.jsonl`), `${JSON.stringify(record)}\n`, "utf8");
    stored = true;
  } catch (error) {
    console.error(`[monidey] Could not store ${kind} submission`, error);
  }

  const webhook =
    kind === "contact"
      ? process.env.CONTACT_WEBHOOK_URL
      : process.env.EARLY_ACCESS_WEBHOOK_URL;

  let forwarded = false;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      forwarded = response.ok;
      if (!response.ok) {
        console.error(`[monidey] Webhook responded with ${response.status}`);
      }
    } catch (error) {
      console.error("[monidey] Webhook request failed", error);
    }
  }

  return { stored, forwarded };
}

/** Small in-memory guard against repeated posts from one client. */
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 6;

export function allowRequest(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= LIMIT) return false;
  entry.count += 1;
  return true;
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}
