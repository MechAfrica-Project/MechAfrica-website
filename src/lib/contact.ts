/**
 * What the contact form accepts and how a message reads once it is an email.
 * Shared by the form and its API route, and free of server-only code.
 */
export const contactTopics = [
  { value: "partnership", label: "Partnership inquiry", description: "Pilots, districts, institutions, integration" },
  { value: "support", label: "Support inquiry", description: "Help using MechAfrica or resolving an issue" },
  { value: "app_help", label: "App / help inquiry", description: "Downloads, access methods, troubleshooting" },
  { value: "agents", label: "Agent access inquiry", description: "Ask about MechAfrica-managed agent access" },
  { value: "general", label: "General inquiry", description: "Anything else" },
] as const;

export type ContactTopic = (typeof contactTopics)[number]["value"];

export type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  topic: ContactTopic;
  message: string;
};

export const contactLimits = {
  name: 120,
  email: 254,
  phone: 40,
  organization: 160,
  message: 5000,
} as const;

/** People never see this field, so anything typed in it came from a bot. */
export const CONTACT_TRAP_FIELD = "extra_reference";

export function isContactTopic(value: unknown): value is ContactTopic {
  return contactTopics.some((topic) => topic.value === value);
}

export function topicLabel(value: ContactTopic): string {
  return contactTopics.find((topic) => topic.value === value)?.label ?? value;
}

const oneLine = (value: unknown) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";

export function parseContactMessage(
  data: unknown,
): { ok: true; message: ContactMessage } | { ok: false; error: string } {
  const fields = (typeof data === "object" && data !== null ? data : {}) as Record<string, unknown>;
  const name = oneLine(fields.name);
  const email = oneLine(fields.email);
  const phone = oneLine(fields.phone);
  const organization = oneLine(fields.organization);
  const message = typeof fields.message === "string" ? fields.message.trim() : "";
  const fail = (error: string) => ({ ok: false as const, error });

  if (!name) return fail("Enter your name.");
  if (!email) return fail("Enter your email address.");
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email)) {
    return fail("Check your email address. It should look like name@example.com.");
  }
  if (!isContactTopic(fields.topic)) return fail("Choose an inquiry type.");
  if (!message) return fail("Write a message.");

  const values = { name, email, phone, organization, message };
  for (const [field, limit] of Object.entries(contactLimits)) {
    if (values[field as keyof typeof values].length > limit) {
      return fail(`Shorten your ${field} to ${limit.toLocaleString("en")} characters or fewer.`);
    }
  }

  return { ok: true, message: { ...values, topic: fields.topic } };
}

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ESCAPES[character]);

export function composeContactEmail(contact: ContactMessage) {
  const topic = topicLabel(contact.topic);
  const details = [
    ["Name", contact.name],
    ["Email", contact.email],
    ["Phone", contact.phone],
    ["Organization", contact.organization],
    ["Inquiry type", topic],
  ].filter(([, value]) => value);

  const rows = details
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 20px 4px 0;color:#5f6f66;vertical-align:top;white-space:nowrap">${label}</td>` +
        `<td style="padding:4px 0;color:#04301f">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return {
    subject: `${topic}: ${contact.name}`,
    text: `${details.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${contact.message}\n`,
    html:
      `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;max-width:600px">` +
      `<table role="presentation" cellpadding="0" cellspacing="0">${rows}</table>` +
      `<p style="margin:20px 0 0;padding:20px 0 0;border-top:3px solid #a8ef34;color:#04301f;white-space:pre-wrap">` +
      `${escapeHtml(contact.message)}</p></div>`,
  };
}

/** Opens the visitor's own email app with everything they typed already in it. */
export function contactMailto(to: string, fields: Record<string, string>): string {
  const topic = isContactTopic(fields.topic) ? topicLabel(fields.topic) : "Inquiry";
  const lines = [fields.message ?? "", "", fields.name, fields.phone, fields.organization];
  const body = lines.filter((line, index) => index < 2 || line).join("\r\n");
  // Some email apps refuse very long links, so the body stops at a safe length.
  return `mailto:${to}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body.slice(0, 1500))}`;
}
