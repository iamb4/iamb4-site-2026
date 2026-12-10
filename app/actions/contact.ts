"use server";

import { Resend } from "resend";
import { z } from "zod";
import { type ContactResult, contactSchema } from "@/lib/contact";

const FAILED = "Your message couldn't be sent. Please try again in a moment.";

/**
 * Sends a contact form message to CONTACT_TO_EMAIL through Resend, with the
 * sender's address as Reply-To. Validates again on the server; a filled-in
 * honeypot is reported as sent so bots get no signal.
 */
export async function sendContactMessage(
  input: unknown,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      status: "invalid",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const { from, name, subject, message, website } = parsed.data;
  if (website) return { status: "sent" };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !sender) {
    if (process.env.NODE_ENV === "development") {
      console.info("[contact] Email isn't configured; message not sent:", {
        from,
        name,
        subject,
        message,
      });
      return { status: "sent" };
    }
    console.error(
      "[contact] Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
    );
    return { status: "error", message: FAILED };
  }

  // Characters that would break the "Name <address>" header form.
  const displayName = name.replace(/[<>",\r\n]/g, "").trim();
  const replyTo = displayName ? `${displayName} <${from}>` : from;
  const { error } = await new Resend(apiKey).emails.send({
    from: sender,
    to,
    replyTo,
    subject: `[iamb4.com] ${subject.replace(/[\r\n]+/g, " ")}`,
    text: `From: ${replyTo}\n\n${message}`,
  });
  if (error) {
    console.error("[contact] Resend failed:", error);
    return { status: "error", message: FAILED };
  }
  return { status: "sent" };
}
