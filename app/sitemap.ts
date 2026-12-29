import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...getProjects().map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl()).href }));
}
