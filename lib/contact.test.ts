import { afterEach, describe, expect, it, vi } from "vitest";
import { sendContactMessage } from "@/app/actions/contact";
import { contactSchema, emptyContact } from "@/lib/contact";

const valid = {
  ...emptyContact,
  from: "  ada@example.com ",
  subject: "Hello",
  message: "A message that is long enough.",
};

describe("contactSchema", () => {
  it("accepts a complete message and trims it", () => {
    const parsed = contactSchema.parse(valid);
    expect(parsed.from).toBe("ada@example.com");
  });

  it("names the field and the problem for each mistake", () => {
    const result = contactSchema.safeParse({
      ...emptyContact,
      from: "not-an-email",
      message: "short",
    });
    expect(result.success).toBe(false);
    const fields = result.error?.issues.map((i) => i.path[0]);
    expect(fields).toEqual(
      expect.arrayContaining(["from", "subject", "message"]),
    );
  });

  it("keeps Name optional", () => {
    expect(contactSchema.safeParse({ ...valid, name: "" }).success).toBe(true);
  });
});

describe("sendContactMessage", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("returns field errors for invalid input", async () => {
    const result = await sendContactMessage({ ...valid, from: "nope" });
    expect(result.status).toBe("invalid");
    if (result.status === "invalid")
      expect(result.fieldErrors.from).toBeDefined();
  });

  it("reports a filled-in honeypot as sent without sending", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const result = await sendContactMessage({ ...valid, website: "spam" });
    expect(result).toEqual({ status: "sent" });
  });

  it("fails clearly outside development when email isn't configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "");
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await sendContactMessage(valid);
    expect(result.status).toBe("error");
    expect(error).toHaveBeenCalled();
  });
});
