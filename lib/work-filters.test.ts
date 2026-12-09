import { describe, expect, it } from "vitest";
import type { WorkItemCategory } from "@/data/work";
import type { YearRange } from "@/lib/work";
import {
  defaultFilters,
  describeFilters,
  MORE_WORK_LIMIT,
  parseFilters,
  pickMoreWork,
  serializeFilters,
  withQuery,
} from "@/lib/work-filters";

const bounds: YearRange = [2017, 2026];
const parse = (query: string) =>
  parseFilters(new URLSearchParams(query), bounds);

describe("work filters in the URL", () => {
  it("leaves the defaults out of the query string", () => {
    expect(serializeFilters(defaultFilters(bounds), bounds)).toBe("");
  });

  it("round-trips categories and years", () => {
    const filters = {
      range: [2017, 2021] as YearRange,
      categories: ["identity", "design"] as WorkItemCategory[],
    };
    const query = serializeFilters(filters, bounds);
    expect(query).toBe("categories=design,identity&years=2017-2021");
    expect(parse(query)).toEqual({
      range: [2017, 2021],
      categories: ["design", "identity"],
    });
  });

  it("keeps an empty category selection", () => {
    expect(parse("categories=").categories).toEqual([]);
  });

  it("ignores unknown categories and clamps years to the data", () => {
    expect(parse("categories=design,cooking&years=2001-2099")).toEqual({
      range: [2017, 2026],
      categories: ["design"],
    });
  });

  it("falls back to the defaults for a malformed value", () => {
    expect(parse("years=soon")).toEqual(defaultFilters(bounds));
  });

  it("adds the query before a #hash", () => {
    expect(withQuery("/#work", "years=2017-2026")).toBe(
      "/?years=2017-2026#work",
    );
    expect(withQuery("/work/clarity", "")).toBe("/work/clarity");
  });

  it("describes the filters for the More work header", () => {
    expect(describeFilters(defaultFilters(bounds))).toBe(
      "All work · 2022–2026",
    );
    expect(
      describeFilters({ range: [2017, 2026], categories: ["design"] }),
    ).toBe("Design · 2017–2026");
  });
});

describe("pickMoreWork", () => {
  const project = (
    slug: string,
    year: number,
    ...categories: WorkItemCategory[]
  ) => ({
    slug,
    years: [year],
    categories,
  });
  const projects = [
    project("a", 2026, "design"),
    project("b", 2025, "engineering"),
    project("c", 2024, "design"),
    ...Array.from({ length: 10 }, (_, i) =>
      project(`old-${i}`, 2018, "design"),
    ),
  ];
  const all = { range: bounds, categories: ["design"] as WorkItemCategory[] };

  it("shows matching projects without the current one, up to the limit", () => {
    const { items, matched } = pickMoreWork(projects, "a", all);
    expect(matched).toBe(true);
    expect(items.map((p) => p.slug)).not.toContain("a");
    expect(items).toHaveLength(MORE_WORK_LIMIT);
    expect(items[0].slug).toBe("c");
  });

  it("falls back to the newest work when nothing else matches", () => {
    const { items, matched } = pickMoreWork(projects, "b", {
      range: [2025, 2026],
      categories: ["engineering"],
    });
    expect(matched).toBe(false);
    expect(items.map((p) => p.slug).slice(0, 2)).toEqual(["a", "c"]);
  });
});
