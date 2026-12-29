"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { sendContactMessage } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  type ContactResult,
  type ContactValues,
  contactSchema,
  emptyContact,
  SEND_FAILED,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

// Matches the site's other outline controls (load more, Reset filters).
const control = "bg-card shadow-none";

type TextField = {
  name: Exclude<keyof ContactValues, "website" | "message">;
  label: string;
  type?: string;
  autoComplete: string;
};

const textFields: TextField[] = [
  { name: "from", label: "Email", type: "email", autoComplete: "email" },
  { name: "name", label: "Name (optional)", autoComplete: "name" },
  { name: "subject", label: "Subject", autoComplete: "off" },
];

/**
 * The contact section's form: validated in the browser with React Hook Form
 * and again by the sendContactMessage Server Action, which emails it.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyContact,
  });

  const onSubmit = (values: ContactValues) => {
    setFailure(null);
    startTransition(async () => {
      let result: ContactResult;
      try {
        result = await sendContactMessage(values);
      } catch {
        // The request itself failed (offline, for example). Uncaught, it would
        // replace the page with an error screen and lose the message.
        result = { status: "error", message: SEND_FAILED };
      }
      if (result.status === "sent") {
        form.reset(emptyContact);
        setSent(true);
      } else if (result.status === "invalid") {
        for (const [name, messages] of Object.entries(result.fieldErrors)) {
          form.setError(name as keyof ContactValues, {
            message: messages?.[0],
          });
        }
      } else {
        setFailure(result.message);
      }
    });
  };

  if (sent) {
    return (
      <div role="status" className="mt-11 flex flex-col items-start gap-4">
        <p className="text-card-title">Thanks, your message was sent.</p>
        <p className="text-body-copy text-muted-foreground">
          I'll reply to the address you gave.
        </p>
        <Button
          variant="outline"
          className={control}
          onClick={() => setSent(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="relative mt-11 flex flex-col gap-6"
      aria-label="Contact"
    >
      {/* Two columns from md: Message on the left, the short fields on the right. */}
      <div className="grid gap-7 md:grid-cols-2">
        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="h-full">
              <FieldLabel htmlFor="contact-message" className="text-label">
                Message
              </FieldLabel>
              <Textarea
                {...field}
                id="contact-message"
                rows={6}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? "contact-message-error" : undefined
                }
                className={cn("min-h-40 flex-1", control)}
              />
              {fieldState.invalid && (
                <FieldError
                  id="contact-message-error"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
        <FieldGroup>
          {textFields.map(({ name, label, type, autoComplete }) => (
            <Controller
              key={name}
              name={name}
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor={`contact-${name}`}
                    className="text-label"
                  >
                    {label}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`contact-${name}`}
                    type={type}
                    autoComplete={autoComplete}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? `contact-${name}-error` : undefined
                    }
                    className={control}
                  />
                  {fieldState.invalid && (
                    <FieldError
                      id={`contact-${name}-error`}
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
          ))}
        </FieldGroup>
      </div>

      {/* Honeypot: off-screen and out of the tab order; bots fill it in. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          {...form.register("website")}
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {failure && (
        <p role="alert" className="text-body-copy text-destructive">
          {failure}
        </p>
      )}

      <Button
        type="submit"
        variant="outline"
        disabled={pending}
        className={cn("self-start", control)}
      >
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
