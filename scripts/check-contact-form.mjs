/**
 * Checks what the contact form accepts and how a message is turned into email.
 *
 * Usage: node --test scripts/check-contact-form.mjs   (Node 22.18 or newer)
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import {
  composeContactEmail,
  contactLimits,
  contactMailto,
  parseContactMessage,
} from "../src/lib/contact.ts";

const valid = {
  name: "Ama Mensah",
  email: "ama@example.com",
  phone: "+233 20 000 0000",
  organization: "",
  topic: "support",
  message: "Line one\nLine two",
};

const errorFor = (changes) => {
  const result = parseContactMessage({ ...valid, ...changes });
  return result.ok ? null : result.error;
};

test("accepts a complete message and keeps its line breaks", () => {
  const result = parseContactMessage(valid);
  assert.equal(result.ok, true);
  assert.equal(result.message.message, "Line one\nLine two");
});

test("names what is missing or wrong", () => {
  assert.match(errorFor({ name: "  " }), /name/);
  assert.match(errorFor({ email: "" }), /email/);
  assert.match(errorFor({ topic: "nonsense" }), /inquiry type/);
  assert.match(errorFor({ message: "\n " }), /message/);
  assert.match(errorFor({ message: "x".repeat(contactLimits.message + 1) }), /5,000/);
  for (const email of ["ama", "ama@example", "a b@example.com", "a@b.com,c@d.com", "Ama <a@b.com>"]) {
    assert.match(errorFor({ email }) ?? "", /name@example\.com/, email);
  }
});

test("survives input that is not a form at all", () => {
  for (const junk of [null, undefined, "text", 7, [], { name: { a: 1 } }]) {
    assert.equal(parseContactMessage(junk).ok, false);
  }
});

test("a name cannot add lines to the subject", () => {
  const { message } = parseContactMessage({ ...valid, name: "Ama\r\nBcc: someone@example.com" });
  assert.equal(composeContactEmail(message).subject, "Support inquiry: Ama Bcc: someone@example.com");
});

test("markup in a message is shown, not run", () => {
  const { message } = parseContactMessage({ ...valid, name: '<img src=x>"', message: "<script>1</script>" });
  const { html, text } = composeContactEmail(message);
  assert.ok(!html.includes("<img") && !html.includes("<script>"));
  assert.ok(html.includes("&lt;script&gt;1&lt;/script&gt;"));
  assert.ok(text.includes("<script>1</script>"));
});

test("leaves out optional details that were not given", () => {
  const { message } = parseContactMessage(valid);
  const { text } = composeContactEmail(message);
  assert.ok(text.includes("Phone: +233 20 000 0000"));
  assert.ok(!text.includes("Organization"));
});

test("the email-app fallback carries the message", () => {
  const url = new URL(contactMailto("hello@mechafrica.com", { ...valid, message: "50% off & more?" }));
  assert.equal(url.pathname, "hello@mechafrica.com");
  assert.equal(url.searchParams.get("subject"), "Support inquiry");
  assert.match(url.searchParams.get("body"), /^50% off & more\?\r\n\r\nAma Mensah/);
});
