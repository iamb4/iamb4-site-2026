import { expect, type Page, test } from "@playwright/test";
import { getProjects } from "@/lib/projects";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

const projects = getProjects();
const [first] = projects;

const meta = (page: Page, name: string) =>
  page
    .locator(`meta[property="${name}"], meta[name="${name}"]`)
    .getAttribute("content");

for (const { path, title, description } of [
  { path: "/", title: SITE_TITLE, description: SITE_DESCRIPTION },
  {
    path: `/work/${first.slug}`,
    title: `${first.project} · ${SITE_NAME}`,
    description: first.summary,
  },
]) {
  test(`${path} has a title, description and preview image`, async ({
    page,
    request,
  }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    expect(await meta(page, "description")).toBe(description);
    expect(await meta(page, "og:title")).toBe(title);
    expect(await meta(page, "og:description")).toBe(description);
    expect(await meta(page, "twitter:card")).toBe("summary_large_image");

    const image = new URL((await meta(page, "og:image")) ?? "");
    const response = await request.get(image.pathname + image.search);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
  });
}

test("the sitemap lists the home page and every project", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname,
  );
  expect(paths).toEqual(["/", ...projects.map((p) => `/work/${p.slug}`)]);
});

test("robots.txt leaves the sitemap out while indexing is off", async ({
  request,
}) => {
  const text = await (await request.get("/robots.txt")).text();
  expect(text).toContain("Allow: /");
  expect(text).not.toContain("Sitemap");
});
