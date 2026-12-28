"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Button } from "@/components/ui/button";
import type { ProjectSummary } from "@/types/project";

const INITIAL_COUNT = 5;
const LOAD_MORE_COUNT = 3;

/** The home work list: every project, newest first, a few at a time. */
export function WorkList({ items }: { items: ProjectSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleItems = items.slice(0, visibleCount);

  return (
    <div className="mt-11 flex flex-col gap-16">
      {visibleItems.map((item, i) => (
        <ProjectCard
          key={item.slug}
          project={item}
          number={i + 1}
          href={`/work/${item.slug}`}
        />
      ))}
      <div className="flex items-center gap-2.5">
        <Button
          variant="outline"
          size="icon-lg"
          className="rounded-full bg-card shadow-none hover:bg-card/90"
          disabled={visibleCount >= items.length}
          onClick={() => setVisibleCount((count) => count + LOAD_MORE_COUNT)}
          aria-label="Load more work"
        >
          <Plus className="size-4" />
        </Button>
        <span className="text-label text-foreground">
          {visibleItems.length} / {items.length}
        </span>
      </div>
    </div>
  );
}
