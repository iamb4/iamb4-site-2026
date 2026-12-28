import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_WORK_CATEGORIES } from "@/data/work";
import { getAllProjects, getProject, getProjects } from "@/lib/projects";

// Checks every file in content/work/ against the rules in types/project.ts, so
// mistakes show up while content is written by hand.
const projects = getAllProjects();

const DATE = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FOCUS = /^\d{1,3}% \d{1,3}%$/;

describe("project content", () => {
  it("reads every Markdown file", () => {
    const files = readdirSync(path.join(process.cwd(), "content/work"));
    expect(projects).toHaveLength(
      files.filter((f) => f.endsWith(".md")).length,
    );
  });

  it("has well-formed slugs (file names)", () => {
    for (const { slug } of projects) expect(slug).toMatch(SLUG);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s is valid", (_, p) => {
    expect(p.project.trim()).not.toBe("");
    for (const category of p.categories) {
      expect(ALL_WORK_CATEGORIES).toContain(category);
    }
    if (p.date !== null) expect(p.date).toMatch(DATE);
    if (p.order !== undefined) expect(Number.isInteger(p.order)).toBe(true);
    if (p.startDate != null) {
      expect(p.startDate).toMatch(DATE);
      expect(p.date).not.toBeNull();
      expect(p.startDate <= (p.date as string)).toBe(true);
    }
    for (const image of [p.cover, ...p.images]) {
      expect(image.src).toMatch(/^\//);
      expect(existsSync(path.join(process.cwd(), "public", image.src))).toBe(
        true,
      );
      expect(image.alt.trim()).not.toBe("");
      expect(image.width).toBeGreaterThan(0);
      if (image.focus) expect(image.focus).toMatch(FOCUS);
      if (image.layout)
        expect(["full", "pair", "spread"]).toContain(image.layout);
      if (image.note) expect(image.note.text.trim()).not.toBe("");
    }
    expect([null, "live", "offline"]).toContain(p.status);
    if (p.liveUrl !== null) expect(p.liveUrl).toMatch(/^https?:\/\//);
    if (p.oldUrl !== null) expect(p.oldUrl).toMatch(/^https?:\/\//);
  });

  it("gives published projects the fields their card and page show", () => {
    for (const p of getProjects()) {
      expect(p.categories.length, p.slug).toBeGreaterThan(0);
      expect(p.years.length, p.slug).toBeGreaterThan(0);
    }
  });
});

describe("getProjects", () => {
  it("lists published projects newest first and leaves out drafts", () => {
    const list = getProjects();
    expect(list.every((p) => p.date !== null)).toBe(true);
    const dates = list.map((p) => p.date as string);
    expect(dates).toEqual([...dates].sort().reverse());
    const dated = projects.filter((p) => p.date !== null);
    expect(list).toHaveLength(dated.length);
  });

  it("puts projects with an order first among those with the same date", () => {
    const slugs = getProjects().map((p) => p.slug);
    expect(slugs.slice(0, 2)).toEqual(["clarity", "clarity-monthly-reports"]);
    expect(slugs.indexOf("twitter")).toBe(
      slugs.indexOf("twitter-atmosphere") - 1,
    );
  });

  it("finds a published project by slug, but not a draft", () => {
    const draft = projects.find((p) => p.date === null);
    expect(getProject(getProjects()[0].slug)).toBeDefined();
    if (draft) expect(getProject(draft.slug)).toBeUndefined();
  });

  it("spans every year from the start date to the date", () => {
    const atmosphere = getProject("twitter-atmosphere");
    expect(atmosphere?.years).toEqual([2021, 2022]);
  });
});
