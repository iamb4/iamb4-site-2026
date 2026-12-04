import { describe, expect, it } from "vitest";
import type { WorkItem, WorkItemCategory } from "@/data/work";
import {
  filterWork,
  formatYears,
  getDefaultYearRange,
  getYearBounds,
} from "@/lib/work";

function item(
  title: string,
  years: number[],
  categories: WorkItemCategory[],
): WorkItem {
  return {
    workInfo: { tagline: "", title, description: "" },
    categories,
    years,
    image: "",
    link: "",
  };
}

const items = [
  item("A", [2025], ["design"]),
  item("B", [2022, 2023], ["development"]),
  item("C", [2019], ["design", "development"]),
  item("D", [2015, 2018], ["apparel"]),
];

const titles = (list: WorkItem[]) => list.map((i) => i.workInfo.title);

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

describe("getYearBounds", () => {
  it("finds the earliest and latest year across all items", () => {
    expect(getYearBounds(items)).toEqual([2015, 2025]);
  });
});

describe("getDefaultYearRange", () => {
  it("covers the most recent span of years, inclusive", () => {
    expect(getDefaultYearRange([2015, 2025], 5)).toEqual([2021, 2025]);
  });

  it("clamps to the earliest year when the span is longer than the data", () => {
    expect(getDefaultYearRange([2023, 2025], 5)).toEqual([2023, 2025]);
  });
});

describe("filterWork", () => {
  const all: WorkItemCategory[] = [
    "design",
    "development",
    "identity",
    "apparel",
  ];

  it("includes the range's start and end years", () => {
    expect(titles(filterWork(items, [2019, 2025], all))).toEqual([
      "A",
      "B",
      "C",
    ]);
  });

  it("matches a multi-year item when any of its years is in range", () => {
    expect(titles(filterWork(items, [2016, 2017], all))).toEqual([]);
    expect(titles(filterWork(items, [2018, 2018], all))).toEqual(["D"]);
  });

  it("matches an item with any selected category", () => {
    expect(titles(filterWork(items, [2015, 2025], ["development"]))).toEqual([
      "B",
      "C",
    ]);
  });

  it("shows every category when none are selected", () => {
    expect(filterWork(items, [2015, 2025], [])).toHaveLength(items.length);
  });

  it("requires both the year range and a category to match", () => {
    expect(titles(filterWork(items, [2020, 2025], ["design"]))).toEqual(["A"]);
  });
});
