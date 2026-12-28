/** Formats a project's years as "2021" or "2019–2023". Returns "" for no years. */
export function formatYears(years: number[]): string {
  if (years.length === 0) return "";
  const sorted = [...years].sort((a, b) => a - b);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  return first === last ? String(first) : `${first}–${last}`;
}

/** How many projects the More work grid shows, before its All work tile. */
export const MORE_WORK_LIMIT = 7;

/** The projects for a project page's More work grid: the newest, without the current one. */
export function pickMoreWork<T extends { slug: string }>(
  projects: T[],
  current: string,
): T[] {
  return projects.filter((p) => p.slug !== current).slice(0, MORE_WORK_LIMIT);
}
