"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { YearRange } from "@/lib/work";
import {
  hasFilterParams,
  parseFilters,
  serializeFilters,
  type WorkFilters,
} from "@/lib/work-filters";

// The work filters live in the URL. They're also saved for the browser tab's
// session, so arriving without them (the logo, a typed URL) brings them back.
// Components using this read the query string: wrap them in <Suspense>.

const STORAGE_KEY = "work-filters";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const readStored = () => sessionStorage.getItem(STORAGE_KEY) ?? "";

function store(query: string) {
  sessionStorage.setItem(STORAGE_KEY, query);
  for (const listener of listeners) listener();
}

/**
 * The current work filters and their query string, from the URL or else the
 * session. `setFilters` updates both without a navigation.
 */
export function useWorkFilters(bounds: YearRange) {
  const searchParams = useSearchParams();
  const stored = useSyncExternalStore(subscribe, readStored, () => "");

  const fromUrl = hasFilterParams(searchParams);
  const source = fromUrl ? searchParams : new URLSearchParams(stored);
  const filters = parseFilters(source, bounds);
  const query = serializeFilters(filters, bounds);

  // Arriving with filters in the URL (a shared link) makes them the session's.
  useEffect(() => {
    if (fromUrl && query !== readStored()) store(query);
  }, [fromUrl, query]);

  const setFilters = useCallback(
    (next: WorkFilters) => {
      const nextQuery = serializeFilters(next, bounds);
      store(nextQuery);
      const url = new URL(window.location.href);
      url.search = nextQuery;
      window.history.replaceState(null, "", url);
    },
    [bounds],
  );

  return { filters, query, setFilters };
}
