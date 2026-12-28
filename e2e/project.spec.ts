import { expect, type Page, test } from "@playwright/test";
import { getProjects } from "@/lib/projects";
import { pickMoreWork } from "@/lib/work";

// Expectations come from the real content and the same logic the pages use.
const projects = getProjects();
const [first] = projects;

const tileTitles = (page: Page) =>
  page
    .getByRole("region", { name: "More work" })
    .locator("li a > span > span:first-child")
    .allTextContents();

test("a home card opens its project page", async ({ page }) => {
  await page.goto("/");
  await page.locator("#work a", { hasText: first.project }).first().click();
  await expect(page).toHaveURL(`/work/${first.slug}`);
  await expect(
    page.getByRole("heading", { level: 1, name: first.project }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
});

test("More work shows the newest other projects and links back to the list", async ({
  page,
}) => {
  await page.goto(`/work/${first.slug}`);
  expect(await tileTitles(page)).toEqual(
    pickMoreWork(projects, first.slug).map((p) => p.project),
  );

  await page.getByRole("link", { name: "All work →" }).click();
  await expect(page).toHaveURL("/#work");
});
