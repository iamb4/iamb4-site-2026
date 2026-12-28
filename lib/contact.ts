import { z } from "zod";

// The contact form's fields and rules, shared by the form (inline errors via
// React Hook Form) and the Server Action (which checks everything again).

export const contactSchema = z.object({
  from: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .pipe(z.email("Enter a valid email address, like name@example.com.")),
  name: z.string().trim().max(100, "Keep your name under 100 characters."),
  subject: z
    .string()
    .trim()
    .min(1, "Enter a subject.")
    .max(150, "Keep the subject under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Write a message of at least 10 characters.")
    .max(5000, "Keep the message under 5,000 characters."),
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: z.string(),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const emptyContact: ContactValues = {
  from: "",
  name: "",
  subject: "",
  message: "",
  website: "",
};

/** Shown when a message fails to send, on the server or on the way to it. */
export const SEND_FAILED =
  "Your message couldn't be sent. Please try again in a moment.";

export type ContactResult =
  | { status: "sent" }
  | {
      status: "invalid";
      fieldErrors: Partial<Record<keyof ContactValues, string[]>>;
    }
  | { status: "error"; message: string };
