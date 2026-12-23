import { NextResponse } from "next/server";

import { siteConfig } from "@/content/site-config";
import {
  CONTACT_TRAP_FIELD,
  composeContactEmail,
  parseContactMessage,
  type ContactMessage,
} from "@/lib/contact";

const SEND_TIMEOUT_MS = 10_000;
const NOT_SENT = "There was a problem on our side.";

/** Resolves only once Resend has accepted the email; anything else throws. */
async function sendToTeam(contact: ContactMessage) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // Resend's own address only delivers to the Resend account's owner. Set
      // RESEND_FROM_EMAIL to one on a domain that is verified there.
      from: `MechAfrica website <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
      to: [process.env.CONTACT_EMAIL || siteConfig.contact.email],
      reply_to: contact.email,
      ...composeContactEmail(contact),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
  });

  if (!response.ok) {
    const problem = (await response.json().catch(() => null)) as { name?: string } | null;
    throw new Error(`Resend answered ${response.status} ${problem?.name ?? ""}`.trim());
  }
}

export async function POST(req: Request) {
  const data: unknown = await req.json().catch(() => null);

  // Bots get the same answer as people, so they have no reason to try again.
  if ((data as Record<string, unknown> | null)?.[CONTACT_TRAP_FIELD]) {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseContactMessage(data);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    await sendToTeam(parsed.message);
  } catch (error) {
    // The reason only: logs are no place for what a visitor wrote.
    console.error("Contact form email not sent:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: NOT_SENT }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
