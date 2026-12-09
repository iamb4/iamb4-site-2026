import Link from "next/link";
import { ProjectImage } from "@/components/project/ProjectImage";
import { ALL_WORK_CATEGORIES } from "@/data/work";
import { formatYears, type YearRange } from "@/lib/work";
import {
  describeFilters,
  serializeFilters,
  type WorkFilters,
  withQuery,
} from "@/lib/work-filters";
import type { ProjectSummary } from "@/types/project";

type MoreWorkGridProps = {
  items: ProjectSummary[];
  /** False when nothing else matched the filters and `items` is the newest work. */
  matched: boolean;
  filters: WorkFilters;
  /** The filters' query string, carried on to the links. */
  query: string;
  bounds: YearRange;
};

/**
 * Figma: Project page — Editorial › More work, and More work — no other matches.
 * Square tiles of other projects that match the home page filters.
 */
export function MoreWorkGrid({
  items,
  matched,
  filters,
  query,
  bounds,
}: MoreWorkGridProps) {
  const described = describeFilters(filters);
  const allWork = serializeFilters(
    { range: bounds, categories: ALL_WORK_CATEGORIES },
    bounds,
  );
  return (
    <section aria-labelledby="more-work" className="flex flex-col gap-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="more-work" className="text-card-title text-foreground">
          More work
        </h2>
        <p className="flex flex-wrap gap-3 text-caption">
          <span className="text-muted-foreground">
            {matched
              ? described
              : `No other projects match ${described}. Showing recent work.`}
          </span>
          <Link
            href={withQuery("/#work", query)}
            className="text-foreground underline underline-offset-2"
          >
            Change filters
          </Link>
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={withQuery(`/work/${item.slug}`, query)}
              className="relative block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ProjectImage
                image={item.cover}
                className="aspect-square w-full"
                sizes="(min-width: 1232px) 251px, 50vw"
              />
              <span className="absolute bottom-0 left-0 flex h-17 w-2/3 flex-col gap-0.5 bg-primary p-3 text-primary-foreground">
                <span className="truncate text-label">{item.project}</span>
                <span className="text-caption text-primary-foreground/70">
                  {formatYears(item.years)}
                </span>
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={withQuery("/#work", allWork)}
            className="flex aspect-square items-center justify-center border border-border text-label text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            All work →
          </Link>
        </li>
      </ul>
    </section>
  );
}
