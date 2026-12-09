import type { WorkItemCategory } from "@/data/work";

/** Anything the work filters can sort through: a project or a summary of one. */
export type Filterable = { years: number[]; categories: WorkItemCategory[] };

export type YearRange = [start: number, end: number];

/** Formats a project's years as "2021" or "2019–2023". Returns "" for no years. */
export function formatYears(years: number[]): string {
  if (years.length === 0) return "";
  const sorted = [...years].sort((a, b) => a - b);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  return first === last ? String(first) : `${first}–${last}`;
}

/** The earliest and latest year across all items. */
export function getYearBounds(items: Filterable[]): YearRange {
  const years = items.flatMap((item) => item.years);
  return [Math.min(...years), Math.max(...years)];
}

/** The most recent `span` years within the bounds, clamped to the earliest year. */
export function getDefaultYearRange(
  [min, max]: YearRange,
  span: number,
): YearRange {
  return [Math.max(min, max - (span - 1)), max];
}

/**
 * Keeps items with at least one year inside the range (inclusive) and at least
 * one selected category. Selecting no categories shows every category.
 */
export function filterWork<T extends Filterable>(
  items: T[],
  [start, end]: YearRange,
  categories: WorkItemCategory[],
): T[] {
  return items.filter((item) => {
    const inRange = item.years.some((year) => year >= start && year <= end);
    const inCategory =
      categories.length === 0 ||
      item.categories.some((category) => categories.includes(category));
    return inRange && inCategory;
  });
}
