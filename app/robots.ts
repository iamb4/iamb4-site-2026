import type { MetadataRoute } from "next";
import { allowIndexing } from "@/lib/indexing";
import { siteUrl } from "@/lib/site";

// Crawling is always allowed: until indexing is on, pages carry a noindex
// header (next.config.ts), and a crawler has to fetch a page to see it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(allowIndexing() && {
      sitemap: new URL("/sitemap.xml", siteUrl()).href,
    }),
  };
}
