"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { CategoryFilter } from "@/components/sections/CategoryFilter";
import { WorkCard } from "@/components/sections/WorkCard";
import { YearRangeSlider } from "@/components/sections/YearRangeSlider";
import { Button } from "@/components/ui/button";
import {
  ALL_WORK_CATEGORIES,
  type WorkItem,
  type WorkItemCategory,
} from "@/data/work";

const PAGE_SIZE = 3;
const DEFAULT_RANGE_YEARS = 5;

export function WorkList({ items }: { items: WorkItem[] }) {
  const allYears = items.flatMap((item) => item.years);
  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);
  const defaultStartYear = Math.max(
    minYear,
    maxYear - (DEFAULT_RANGE_YEARS - 1),
  );

  const [range, setRange] = useState<[number, number]>([
    defaultStartYear,
    maxYear,
  ]);
  const [selectedCategories, setSelectedCategories] =
    useState<WorkItemCategory[]>(ALL_WORK_CATEGORIES);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const inRange = item.years.some(
          (year) => year >= range[0] && year <= range[1],
        );
        const inCategory =
          selectedCategories.length === 0 ||
          item.categories.some((category) =>
            selectedCategories.includes(category),
          );
        return inRange && inCategory;
      }),
    [items, range, selectedCategories],
  );

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  function handleRangeChange(next: [number, number]) {
    setRange(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleCategoryChange(next: WorkItemCategory[]) {
    setSelectedCategories(next);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div>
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
      <div className="flex flex-col gap-4">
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
      </div>
      <div className="flex items-center gap-4 pt-4">
        <Button
          variant="outline"
          size="icon"
          className="size-14 rounded-full bg-card hover:bg-card/90"
          disabled={!hasMore}
          onClick={() =>
            setVisibleCount((count) =>
              Math.min(count + PAGE_SIZE, filteredItems.length),
            )
          }
          aria-label="Load more work"
        >
          <Plus className="size-5" />
        </Button>
        <span className="text-sm text-muted-foreground">
          {visibleItems.length} / {filteredItems.length}
        </span>
      </div>
    </div>
  );
}
