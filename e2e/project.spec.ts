import { expect, type Page, test } from "@playwright/test";
import { getProjects, toSummary } from "@/lib/projects";
import { getYearBounds } from "@/lib/work";
import { MORE_WORK_LIMIT, pickMoreWork } from "@/lib/work-filters";

// Expectations come from the real content and the same logic the pages use.
const projects = getProjects();
const summaries = projects.map(toSummary);
const bounds = getYearBounds(projects);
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

test("More work follows the home filters and leaves out the current project", async ({
  page,
}) => {
  const filters = { range: bounds, categories: ["design" as const] };
  const expected = pickMoreWork(summaries, first.slug, filters);
  expect(expected.matched).toBe(true);

  await page.goto(
    `/work/${first.slug}?categories=design&years=${bounds[0]}-${bounds[1]}`,
  );
  const grid = page.getByRole("region", { name: "More work" });
  await expect(
    grid.getByText(`Design · ${bounds[0]}–${bounds[1]}`),
  ).toBeVisible();
  const titles = await tileTitles(page);
  expect(titles).toEqual(expected.items.map((p) => p.project));
  expect(titles).not.toContain(first.project);
  expect(titles.length).toBeLessThanOrEqual(MORE_WORK_LIMIT);
});

test("filters carry from the home page to a project and back", async ({
  page,
}) => {
  await page.goto("/");
  // Turn Engineering off: the URL records the change.
  await page.getByRole("button", { name: "Engineering" }).click();
  await expect(page).toHaveURL(/categories=design,identity,apparel/);

  const card = page.locator("#work a").first();
  await expect(card).toHaveAttribute(
    "href",
    /categories=design,identity,apparel/,
  );
  await card.click();
  await expect(page.getByRole("region", { name: "More work" })).toContainText(
    "Design, Identity, Apparel",
  );

  // Change filters returns to the list with the same selection.
  await page.getByRole("link", { name: "Change filters" }).click();
  await expect(
    page.getByRole("button", { name: "Engineering" }),
  ).toHaveAttribute("aria-pressed", "false");

  // Arriving without them in the URL (the logo, a typed address) restores them
  // from the session.
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Engineering" }),
  ).toHaveAttribute("aria-pressed", "false");
});

test("More work falls back to recent work when nothing else matches", async ({
  page,
}) => {
  const year = Number(first.date?.slice(0, 4));
  const filters = {
    range: [year, year] as [number, number],
    categories: first.categories,
  };
  const expected = pickMoreWork(summaries, first.slug, filters);
  test.skip(expected.matched, "another project shares the newest year");

  await page.goto(`/work/${first.slug}?years=${year}-${year}`);
  await expect(
    page.getByText(/No other projects match .* Showing recent work\./),
  ).toBeVisible();
  expect(await tileTitles(page)).toEqual(expected.items.map((p) => p.project));
});
