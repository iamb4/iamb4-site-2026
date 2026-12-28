import { describe, expect, it } from "vitest";
import { formatYears, MORE_WORK_LIMIT, pickMoreWork } from "@/lib/work";

describe("formatYears", () => {
  it("shows a single year", () => {
    expect(formatYears([2021])).toBe("2021");
  });

  it("shows the span of several years, regardless of order", () => {
    expect(formatYears([2023, 2019, 2021])).toBe("2019–2023");
  });

  it("collapses duplicate years to one", () => {
    expect(formatYears([2020, 2020])).toBe("2020");
  });

  it("returns an empty string for no years", () => {
    expect(formatYears([])).toBe("");
  });
});

describe("pickMoreWork", () => {
  const projects = Array.from({ length: 10 }, (_, i) => ({ slug: `p-${i}` }));

  it("keeps the order and leaves out the current project, up to the limit", () => {
    const slugs = pickMoreWork(projects, "p-1").map((p) => p.slug);
    expect(slugs).toHaveLength(MORE_WORK_LIMIT);
    expect(slugs.slice(0, 2)).toEqual(["p-0", "p-2"]);
    expect(slugs).not.toContain("p-1");
  });
});
