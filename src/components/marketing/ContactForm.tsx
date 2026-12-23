"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";

import { siteConfig } from "@/content/site-config";
import {
  CONTACT_TRAP_FIELD,
  contactLimits,
  contactMailto,
  contactTopics,
  type ContactTopic,
} from "@/lib/contact";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm({
  defaultTopic = "general",
  className,
}: {
  defaultTopic?: ContactTopic;
  className?: string;
}) {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = React.useState<string | null>(null);
  /** Set when delivery failed on our side: the same message, ready to email. */
  const [mailto, setMailto] = React.useState<string | null>(null);
  const [topic, setTopic] = React.useState<ContactTopic>(defaultTopic);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);
    setMailto(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, string>;
    const offerEmail = () => setMailto(contactMailto(siteConfig.contact.email, payload));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const json = (await res.json().catch(() => null)) as { error?: string } | null;
        setStatus("error");
        setError(json?.error || "There was a problem on our side.");
        if (res.status !== 400) offerEmail();
        return;
      }

      setStatus("success");
      form.reset();
      setTopic(defaultTopic);
    } catch {
      setStatus("error");
      setError("We couldn’t reach MechAfrica. Check your connection and try again.");
      offerEmail();
    }
  }

  return (
    <div className={cn("rounded-3xl border bg-card p-6 shadow-sm", className)}>
      <form onSubmit={onSubmit} className="space-y-4" aria-label="Contact form">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="name">
              Full name
            </label>
            <Input
              id="name"
              name="name"
              required
              maxLength={contactLimits.name}
              autoComplete="name"
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              maxLength={contactLimits.email}
              autoComplete="email"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="phone">
              Phone (optional)
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              maxLength={contactLimits.phone}
              autoComplete="tel"
              placeholder="+233 ..."
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="organization">
              Organization (optional)
            </label>
            <Input
              id="organization"
              name="organization"
              maxLength={contactLimits.organization}
              autoComplete="organization"
              placeholder="Company / institution"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground" htmlFor="topic">
            Inquiry type
          </label>
          <select
            id="topic"
            name="topic"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value as ContactTopic)}
            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
          >
            {contactTopics.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <div className="text-xs text-muted-foreground">
            {contactTopics.find((o) => o.value === topic)?.description}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground" htmlFor="message">
            Message
          </label>
          <Textarea
            id="message"
            name="message"
            required
            maxLength={contactLimits.message}
            placeholder="How can we help?"
          />
        </div>

        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor={CONTACT_TRAP_FIELD}>Leave this field empty</label>
          <input id={CONTACT_TRAP_FIELD} name={CONTACT_TRAP_FIELD} tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Button
            type="submit"
            variant="secondary"
            className="h-11 rounded-full px-5"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
              </>
            ) : (
              "Send message"
            )}
          </Button>

          <div role="status">
            {status === "success" ? (
              <div className="inline-flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                Message sent. We’ll reply by email.
              </div>
            ) : null}
          </div>
        </div>

        {status === "error" ? (
          <div
            role="alert"
            className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-foreground"
          >
            <div className="font-semibold">Message not sent</div>
            <p className="mt-1 text-muted-foreground">{error}</p>
            {mailto ? (
              <p className="mt-2 text-muted-foreground">
                What you wrote is still here.{" "}
                <a className="font-semibold text-foreground underline underline-offset-4" href={mailto}>
                  Send it from your email app
                </a>{" "}
                or write to {siteConfig.contact.email}.
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="text-xs text-muted-foreground">
          We’ll only use your details to respond to this inquiry.{" "}
          <Link className="underline underline-offset-4" href="/legal/privacy">
            Privacy policy
          </Link>
          .
        </div>
      </form>
    </div>
  );
}

