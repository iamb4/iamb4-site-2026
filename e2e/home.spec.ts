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

test("load more moves keyboard focus to the first new project", async ({
  page,
}) => {
  const cards = page.locator("#work a");
  for (
    let shown = INITIAL_COUNT;
    shown < titles.length;
    shown += LOAD_MORE_COUNT
  ) {
    await loadMore(page).press("Enter");
    await expect(cards.nth(shown)).toBeFocused();
    await expect(page.locator("#work").getByRole("status")).toHaveText(
      `Showing ${Math.min(shown + LOAD_MORE_COUNT, titles.length)} of ${titles.length} projects`,
    );
  }
});

test("newly loaded cards fade in, unless reduced motion is on", async ({
  page,
}) => {
  const animation = (index: number) =>
    page
      .locator("#work a")
      .nth(index)
      .evaluate((card) => getComputedStyle(card).animationName);

  await loadMore(page).click();
  expect(await animation(INITIAL_COUNT - 1)).toBe("none");
  expect(await animation(INITIAL_COUNT)).toBe("enter");

  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await animation(INITIAL_COUNT)).toBe("none");
});

for (const width of [320, 768, 820, 1023, 1024]) {
  test(`fits the screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(scrollWidth).toBe(width);
    // The cards stay clear of the logo column.
    const card = await page.locator("#work a").first().boundingBox();
    const image = await page.locator("#work a img").first().boundingBox();
    expect(image?.x).toBeGreaterThanOrEqual(card?.x ?? 0);
  });
}

test("the theme switch has a name and changes the theme", async ({ page }) => {
  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await expect(toggle).not.toBeChecked();
  await toggle.click();
  await expect(toggle).toBeChecked();
  await expect(page.locator("html")).toHaveClass(/dark/);
});
