import {
  ALL_WORK_CATEGORIES,
  WORK_CATEGORY_LABELS,
  type WorkItemCategory,
} from "@/data/work";
import {
  type Filterable,
  filterWork,
  formatYears,
  getDefaultYearRange,
  type YearRange,
} from "@/lib/work";

// The home page's work filters, kept in the URL (?categories=design&years=2017-2026)
// so the project page's More work grid, shared links and the back button all
// see the same selection. Default values are left out to keep URLs clean.

export type WorkFilters = { range: YearRange; categories: WorkItemCategory[] };

/** How many years the home page shows before anything is changed. */
export const DEFAULT_RANGE_YEARS = 5;

export function defaultFilters(bounds: YearRange): WorkFilters {
  return {
    range: getDefaultYearRange(bounds, DEFAULT_RANGE_YEARS),
    categories: ALL_WORK_CATEGORIES,
  };
}

/** True when the query string sets any filter. */
export function hasFilterParams(params: URLSearchParams): boolean {
  return params.has("categories") || params.has("years");
}

/** Reads filters from a query string, falling back to the defaults for anything missing or invalid. */
export function parseFilters(
  params: URLSearchParams,
  bounds: YearRange,
): WorkFilters {
  const defaults = defaultFilters(bounds);
  const [min, max] = bounds;

  let categories = defaults.categories;
  const categoriesParam = params.get("categories");
  if (categoriesParam !== null) {
    const listed = categoriesParam.split(",");
    categories = ALL_WORK_CATEGORIES.filter((c) => listed.includes(c));
  }

  let range = defaults.range;
  const match = /^(\d{4})-(\d{4})$/.exec(params.get("years") ?? "");
  if (match) {
    const start = Math.max(min, Math.min(max, Number(match[1])));
    const end = Math.max(min, Math.min(max, Number(match[2])));
    range = start <= end ? [start, end] : [end, start];
  }

  return { range, categories };
}

/** The query string for some filters, without a leading "?"; "" for the defaults. */
export function serializeFilters(
  filters: WorkFilters,
  bounds: YearRange,
): string {
  const defaults = defaultFilters(bounds);
  const params = new URLSearchParams();
  const sameCategories =
    filters.categories.length === defaults.categories.length &&
    defaults.categories.every((c) => filters.categories.includes(c));
  if (!sameCategories) {
    params.set(
      "categories",
      ALL_WORK_CATEGORIES.filter((c) => filters.categories.includes(c)).join(
        ",",
      ),
    );
  }
  const [start, end] = filters.range;
  if (start !== defaults.range[0] || end !== defaults.range[1]) {
    params.set("years", `${start}-${end}`);
  }
  // Keep the comma readable: categories=design,development
  return params.toString().replaceAll("%2C", ",");
}

/** Appends a query string to a path, keeping any #hash at the end. */
export function withQuery(href: string, query: string): string {
  if (!query) return href;
  const [path, hash] = href.split("#");
  return `${path}?${query}${hash === undefined ? "" : `#${hash}`}`;
}

/** A short description of the filters, e.g. "Design, Identity · 2017–2026". */
export function describeFilters({ range, categories }: WorkFilters): string {
  const shown =
    categories.length === 0 || categories.length === ALL_WORK_CATEGORIES.length
      ? "All work"
      : ALL_WORK_CATEGORIES.filter((c) => categories.includes(c))
          .map((c) => WORK_CATEGORY_LABELS[c])
          .join(", ");
  return `${shown} · ${formatYears(range)}`;
}

/** How many projects the More work grid shows, before its All work tile. */
export const MORE_WORK_LIMIT = 7;

/**
 * The projects for a project page's More work grid: those matching the
 * filters, without the current one, newest first. When nothing else matches,
 * the newest work instead, with `matched` false so the page can say so.
 */
export function pickMoreWork<T extends Filterable & { slug: string }>(
  projects: T[],
  current: string,
  filters: WorkFilters,
): { items: T[]; matched: boolean } {
  const others = projects.filter((p) => p.slug !== current);
  const matching = filterWork(others, filters.range, filters.categories);
  return matching.length > 0
    ? { items: matching.slice(0, MORE_WORK_LIMIT), matched: true }
    : { items: others.slice(0, MORE_WORK_LIMIT), matched: false };
}
