import { expect, type Page, test } from "@playwright/test";
import { ALL_WORK_CATEGORIES } from "@/data/work";
import { getProjects } from "@/lib/projects";
import { filterWork, getDefaultYearRange, getYearBounds } from "@/lib/work";

// Expectations come from the real content and the same filter logic the page
// uses, so adding or editing projects doesn't break these tests.
const work = getProjects();
const PAGE_SIZE = 3;
const bounds = getYearBounds(work);
const defaultRange = getDefaultYearRange(bounds, 5);

const titlesOf = (items: typeof work) => items.map((i) => i.project);

const cardTitles = (page: Page) => page.locator("#work a h3").allTextContents();
const counter = (page: Page) => page.getByText(/^\d+ \/ \d+$/);
const loadMore = (page: Page) =>
  page.getByRole("button", { name: "Load more work" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders every section", async ({ page }) => {
  await expect(
    page.getByRole("heading", { level: 1, name: "welcome" }),
  ).toBeVisible();
  for (const name of ["work", "about", "contact"]) {
    await expect(
      page.getByRole("heading", { level: 2, name, exact: true }),
    ).toBeVisible();
  }
});

test("load more pages through the default year range", async ({ page }) => {
  const expected = titlesOf(
    filterWork(work, defaultRange, ALL_WORK_CATEGORIES),
  );
  expect(expected.length).toBeGreaterThan(PAGE_SIZE);

  await expect(counter(page)).toHaveText(`${PAGE_SIZE} / ${expected.length}`);
  expect(await cardTitles(page)).toEqual(expected.slice(0, PAGE_SIZE));

  for (let shown = PAGE_SIZE; shown < expected.length; shown += PAGE_SIZE) {
    await loadMore(page).click();
  }

  await expect(counter(page)).toHaveText(
    `${expected.length} / ${expected.length}`,
  );
  expect(await cardTitles(page)).toEqual(expected);
  await expect(loadMore(page)).toBeDisabled();
});

test("category filter narrows the list", async ({ page }) => {
  const engineering = page.getByRole("button", { name: "Engineering" });
  await expect(engineering).toHaveAttribute("aria-pressed", "true");
  await engineering.click();
  await expect(engineering).toHaveAttribute("aria-pressed", "false");

  const expected = titlesOf(
    filterWork(
      work,
      defaultRange,
      ALL_WORK_CATEGORIES.filter((c) => c !== "engineering"),
    ),
  );
  const shown = Math.min(PAGE_SIZE, expected.length);
  await expect(counter(page)).toHaveText(`${shown} / ${expected.length}`);
  expect(await cardTitles(page)).toEqual(expected.slice(0, shown));
});

test("year slider widens the range to all years", async ({ page }) => {
  // The first thumb is the range start; Home moves it to the earliest year.
  await page.getByRole("slider").first().press("Home");

  const expected = titlesOf(filterWork(work, bounds, ALL_WORK_CATEGORIES));
  await expect(counter(page)).toHaveText(
    `${Math.min(PAGE_SIZE, expected.length)} / ${expected.length}`,
  );
});

test("no results shows the empty state, and reset restores the defaults", async ({
  page,
}) => {
  // Only Apparel selected. The test relies on that leaving no work in the
  // default years; the precondition fails loudly if the content changes.
  expect(filterWork(work, defaultRange, ["apparel"])).toHaveLength(0);
  for (const name of ["Design", "Engineering", "Identity"]) {
    await page.getByRole("button", { name }).click();
  }

  await expect(page.getByText("No work matches these filters")).toBeVisible();
  await expect(counter(page)).toHaveCount(0);
  await expect(loadMore(page)).toHaveCount(0);
  expect(await cardTitles(page)).toEqual([]);

  await page.getByRole("button", { name: "Reset filters" }).click();

  const expected = titlesOf(
    filterWork(work, defaultRange, ALL_WORK_CATEGORIES),
  );
  await expect(counter(page)).toHaveText(
    `${Math.min(PAGE_SIZE, expected.length)} / ${expected.length}`,
  );
  for (const name of ["Design", "Engineering", "Identity", "Apparel"]) {
    await expect(page.getByRole("button", { name })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  }
});
