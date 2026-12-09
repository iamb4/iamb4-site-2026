import { describe, expect, it } from "vitest";
import projectsJson from "@/data/temp-data.json";
import { ALL_WORK_CATEGORIES } from "@/data/work";
import type { Project } from "@/types/project";

// Checks data/temp-data.json against the rules in types/project.ts, so
// mistakes show up while the content is filled in by hand.
const projects = projectsJson as Project[];

const DATE = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

describe("project data", () => {
  it("has unique, well-formed slugs", () => {
    const slugs = projects.map((p) => p.slug);
    for (const slug of slugs) expect(slug).toMatch(SLUG);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s is valid", (_, p) => {
    expect(p.project.trim()).not.toBe("");
    for (const category of p.categories) {
      expect(ALL_WORK_CATEGORIES).toContain(category);
    }
    if (p.date !== null) expect(p.date).toMatch(DATE);
    if (p.startDate != null) {
      expect(p.startDate).toMatch(DATE);
      expect(p.date).not.toBeNull();
      expect(p.startDate <= (p.date as string)).toBe(true);
    }
    for (const image of [p.cover, ...p.images]) {
      expect(image.src).toMatch(/^(\/|https?:\/\/)/);
      expect(image.alt.trim()).not.toBe("");
    }
    expect([null, "live", "offline"]).toContain(p.status);
    if (p.liveUrl !== null) expect(p.liveUrl).toMatch(/^https?:\/\//);
    if (p.oldUrl !== null) expect(p.oldUrl).toMatch(/^https?:\/\//);
  });

  it("is sorted newest first, with undated projects last", () => {
    const dates = projects.map((p) => p.date);
    const firstUndated = dates.indexOf(null);
    const dated = (
      firstUndated === -1 ? dates : dates.slice(0, firstUndated)
    ) as string[];
    if (firstUndated !== -1) {
      expect(dates.slice(firstUndated).every((d) => d === null)).toBe(true);
    }
    expect(dated).toEqual([...dated].sort().reverse());
  });
});
