import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/#contact");
});

test("the contact form explains what's missing before sending", async ({
  page,
}) => {
  const form = page.getByRole("form", { name: "Contact" });
  await form.getByRole("button", { name: "Send message" }).click();

  await expect(form.getByLabel("Email")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(form.getByText("Enter your email address.")).toBeVisible();
  await expect(form.getByText("Enter a subject.")).toBeVisible();
  await expect(
    form.getByText("Write a message of at least 10 characters."),
  ).toBeVisible();

  // Each error is tied to its field for screen readers.
  await expect(form.getByLabel("Email")).toHaveAccessibleDescription(
    "Enter your email address.",
  );
  await expect(form.getByLabel("Message")).toHaveAccessibleDescription(
    "Write a message of at least 10 characters.",
  );

  // Fixing a field clears its error.
  await form.getByLabel("Email").fill("ada@example.com");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByText("Enter your email address.")).toBeHidden();
});

test("a failed send keeps what was typed", async ({ page }) => {
  // The e2e server has no Resend key, so sending fails on the server.
  const form = page.getByRole("form", { name: "Contact" });
  await form.getByLabel("Email").fill("ada@example.com");
  await form.getByLabel("Subject").fill("Hello");
  await form.getByLabel("Message").fill("A message that is long enough.");
  await form.getByRole("button", { name: "Send message" }).click();

  await expect(form.getByRole("alert")).toContainText(
    "Your message couldn't be sent.",
  );
  await expect(form.getByLabel("Message")).toHaveValue(
    "A message that is long enough.",
  );
});

test("losing the connection keeps the page and what was typed", async ({
  page,
}) => {
  const form = page.getByRole("form", { name: "Contact" });
  await form.getByLabel("Email").fill("ada@example.com");
  await form.getByLabel("Subject").fill("Hello");
  await form.getByLabel("Message").fill("A message that is long enough.");
  await page.route("**/*", (route) =>
    route.request().method() === "POST" ? route.abort() : route.continue(),
  );
  await form.getByRole("button", { name: "Send message" }).click();

  await expect(form.getByRole("alert")).toContainText(
    "Your message couldn't be sent.",
  );
  await expect(form.getByLabel("Message")).toHaveValue(
    "A message that is long enough.",
  );
});

test("the honeypot is hidden from people", async ({ page }) => {
  const honeypot = page.locator("#contact-website");
  await expect(honeypot).toHaveAttribute("tabindex", "-1");
  await expect(honeypot).not.toBeInViewport();
});
