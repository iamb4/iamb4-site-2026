"use client";

import { Plus } from "lucide-react";
import { type MouseEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Button } from "@/components/ui/button";
import type { ProjectSummary } from "@/types/project";

const INITIAL_COUNT = 5;
const LOAD_MORE_COUNT = 3;

/** The home work list: every project, newest first, a few at a time. */
export function WorkList({ items }: { items: ProjectSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const listRef = useRef<HTMLDivElement>(null);
  const visibleItems = items.slice(0, visibleCount);

  const loadMore = (event: MouseEvent) => {
    // Render first, so the new cards exist, then move focus to the first one:
    // they appear above the button, which turns off after the last batch.
    flushSync(() => setVisibleCount((count) => count + LOAD_MORE_COUNT));
    const firstNew = listRef.current?.querySelectorAll("a")[visibleCount];
    // Only a keyboard press (detail 0) scrolls the page to the card.
    firstNew?.focus({ preventScroll: event.detail > 0 });
  };

  return (
    <div ref={listRef} className="mt-11 flex flex-col gap-16">
      {visibleItems.map((item, i) => (
        <ProjectCard
          key={item.slug}
          project={item}
          number={i + 1}
          href={`/work/${item.slug}`}
          // Cards added by the button fade in; the first ones are just there.
          className={
            i >= INITIAL_COUNT
              ? "motion-safe:animate-in motion-safe:fade-in motion-safe:animation-duration-1000"
              : undefined
          }
        />
      ))}
      <div className="flex items-center gap-2.5">
        <Button
          variant="outline"
          size="icon-lg"
          className="rounded-full bg-card shadow-none hover:bg-card/90"
          disabled={visibleCount >= items.length}
          onClick={loadMore}
          aria-label="Load more work"
        >
          <Plus className="size-4" />
        </Button>
        <span aria-hidden="true" className="text-label text-foreground">
          {visibleItems.length} / {items.length}
        </span>
        <span role="status" className="sr-only">
          {`Showing ${visibleItems.length} of ${items.length} projects`}
        </span>
      </div>
    </div>
  );
}
