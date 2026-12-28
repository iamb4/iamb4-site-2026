import { expect, type Page, test } from "@playwright/test";
import { getProjects } from "@/lib/projects";

// Expectations come from the real content, so adding or editing projects
// doesn't break these tests.
const titles = getProjects().map((p) => p.project);
const INITIAL_COUNT = 5;
const LOAD_MORE_COUNT = 3;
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

test("load more shows every project in order, five and then three at a time", async ({
  page,
}) => {
  expect(titles.length).toBeGreaterThan(INITIAL_COUNT);

  for (
    let shown = INITIAL_COUNT;
    shown < titles.length;
    shown += LOAD_MORE_COUNT
  ) {
    await expect(counter(page)).toHaveText(`${shown} / ${titles.length}`);
    expect(await cardTitles(page)).toEqual(titles.slice(0, shown));
    await loadMore(page).click();
  }

  await expect(counter(page)).toHaveText(`${titles.length} / ${titles.length}`);
  expect(await cardTitles(page)).toEqual(titles);
  await expect(loadMore(page)).toBeDisabled();
});
