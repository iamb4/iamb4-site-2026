"use client";

import Link from "next/link";
import { MoreWorkGrid } from "@/components/project/MoreWorkGrid";
import { useWorkFilters } from "@/hooks/use-work-filters";
import type { YearRange } from "@/lib/work";
import { pickMoreWork, withQuery } from "@/lib/work-filters";
import type { ProjectSummary } from "@/types/project";

type MoreWorkProps = {
  projects: ProjectSummary[];
  current: string;
  bounds: YearRange;
};

/** The More work grid, using the filters from the home page. Wrap in <Suspense>. */
export function MoreWork({ projects, current, bounds }: MoreWorkProps) {
  const { filters, query } = useWorkFilters(bounds);
  const { items, matched } = pickMoreWork(projects, current, filters);
  return (
    <MoreWorkGrid
      items={items}
      matched={matched}
      filters={filters}
      query={query}
      bounds={bounds}
    />
  );
}

/** "← All work", back to the home work list with the same filters. Wrap in <Suspense>. */
export function BackLink({ bounds }: { bounds: YearRange }) {
  const { query } = useWorkFilters(bounds);
  return <BackLinkView href={withQuery("/#work", query)} />;
}

export function BackLinkView({ href }: { href: string }) {
  return (
    <Link href={href} className="self-start text-label text-muted-foreground">
      ← All work
    </Link>
  );
}
