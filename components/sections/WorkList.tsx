"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { CategoryFilter } from "@/components/sections/CategoryFilter";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WorkListEmpty } from "@/components/sections/WorkListEmpty";
import { YearRangeSlider } from "@/components/sections/YearRangeSlider";
import { Button } from "@/components/ui/button";
import { ALL_WORK_CATEGORIES, type WorkItemCategory } from "@/data/work";
import { useWorkFilters } from "@/hooks/use-work-filters";
import { filterWork, type YearRange } from "@/lib/work";
import { defaultFilters, withQuery } from "@/lib/work-filters";
import type { ProjectSummary } from "@/types/project";

const PAGE_SIZE = 3;

type WorkListProps = { items: ProjectSummary[]; bounds: YearRange };

/**
 * The home work list. Filters live in the URL (see useWorkFilters), so the
 * project pages and the back button keep them. Wrap in <Suspense>.
 */
export function WorkList({ items, bounds }: WorkListProps) {
  const [minYear, maxYear] = bounds;
  const { filters, query, setFilters } = useWorkFilters(bounds);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredItems = filterWork(items, filters.range, filters.categories);
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  function update(next: Partial<typeof filters>) {
    setFilters({ ...filters, ...next });
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="mt-11 flex flex-col gap-11">
      <YearRangeSlider
        min={minYear}
        max={maxYear}
        value={filters.range}
        onValueChange={(range: YearRange) => update({ range })}
      />
      <CategoryFilter
        categories={ALL_WORK_CATEGORIES}
        value={filters.categories}
        onValueChange={(categories: WorkItemCategory[]) =>
          update({ categories })
        }
      />
      {filteredItems.length === 0 ? (
        <WorkListEmpty onReset={() => update(defaultFilters(bounds))} />
      ) : (
        <div className="flex flex-col gap-16">
          {visibleItems.map((item, i) => (
            <ProjectCard
              key={item.slug}
              project={item}
              number={i + 1}
              href={withQuery(`/work/${item.slug}`, query)}
            />
          ))}
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="icon-lg"
              className="rounded-full bg-card shadow-none hover:bg-card/90"
              disabled={!hasMore}
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + PAGE_SIZE, filteredItems.length),
                )
              }
              aria-label="Load more work"
            >
              <Plus className="size-4" />
            </Button>
            <span className="text-label text-foreground">
              {visibleItems.length} / {filteredItems.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
