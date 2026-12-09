"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { CategoryFilter } from "@/components/sections/CategoryFilter";
import { WorkCard } from "@/components/sections/WorkCard";
import { WorkListEmpty } from "@/components/sections/WorkListEmpty";
import { YearRangeSlider } from "@/components/sections/YearRangeSlider";
import { Button } from "@/components/ui/button";
import {
  ALL_WORK_CATEGORIES,
  type WorkItem,
  type WorkItemCategory,
} from "@/data/work";
import {
  filterWork,
  getDefaultYearRange,
  getYearBounds,
  type YearRange,
} from "@/lib/work";

const PAGE_SIZE = 3;
const DEFAULT_RANGE_YEARS = 5;

export function WorkList({ items }: { items: WorkItem[] }) {
  const bounds = getYearBounds(items);
  const [minYear, maxYear] = bounds;

  const [range, setRange] = useState<YearRange>(() =>
    getDefaultYearRange(bounds, DEFAULT_RANGE_YEARS),
  );
  const [selectedCategories, setSelectedCategories] =
    useState<WorkItemCategory[]>(ALL_WORK_CATEGORIES);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredItems = useMemo(
    () => filterWork(items, range, selectedCategories),
    [items, range, selectedCategories],
  );

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  function handleRangeChange(next: YearRange) {
    setRange(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleCategoryChange(next: WorkItemCategory[]) {
    setSelectedCategories(next);
    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    setRange(getDefaultYearRange(bounds, DEFAULT_RANGE_YEARS));
    setSelectedCategories(ALL_WORK_CATEGORIES);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="mt-11 flex flex-col gap-11">
      <YearRangeSlider
        min={minYear}
        max={maxYear}
        value={range}
        onValueChange={handleRangeChange}
      />
      <CategoryFilter
        categories={ALL_WORK_CATEGORIES}
        value={selectedCategories}
        onValueChange={handleCategoryChange}
      />
      {filteredItems.length === 0 ? (
        <WorkListEmpty onReset={resetFilters} />
      ) : (
        <div className="flex flex-col gap-9">
          {visibleItems.map((item) => (
            <WorkCard
              key={item.workInfo.title}
              tagline={item.workInfo.tagline}
              title={item.workInfo.title}
              description={item.workInfo.description}
              categories={item.categories}
              years={item.years}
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
