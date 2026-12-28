import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";
import type {
  Project,
  ProjectFrontMatter,
  ProjectImage,
  ProjectSummary,
  SizedImage,
} from "@/types/project";

// The one place that reads project content. Pages and components get projects
// from these functions only, so the source (Markdown files today, a CMS later)
// can change without touching them.

const CONTENT_DIR = path.join(process.cwd(), "content/work");
const PUBLIC_DIR = path.join(process.cwd(), "public");

/** YAML reads 2021 as a number and 2021-05-01 as a Date; keep dates as strings. */
function toDate(value: unknown): string | null {
  if (value == null || value === "") return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function yearsOf(date: string | null, startDate: string | null): number[] {
  if (date === null) return [];
  const end = Number(date.slice(0, 4));
  const start = startDate ? Number(startDate.slice(0, 4)) : end;
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function withSize(image: ProjectImage): SizedImage {
  if (/^https?:\/\//.test(image.src)) {
    throw new Error(
      `${image.src}: remote images need a width and height; add the file to public/ instead`,
    );
  }
  const file = path.join(PUBLIC_DIR, image.src);
  const { width, height } = imageSize(readFileSync(file));
  return { ...image, width, height };
}

function readProject(file: string): Project {
  const { data, content } = matter(
    readFileSync(path.join(CONTENT_DIR, file), "utf8"),
  );
  const front = data as ProjectFrontMatter;
  const date = toDate(front.date);
  const startDate = toDate(front.startDate);
  return {
    ...front,
    slug: file.replace(/\.md$/, ""),
    date,
    startDate,
    years: yearsOf(date, startDate),
    role: front.role ?? [],
    categories: front.categories ?? [],
    collaborators: front.collaborators ?? [],
    tools: front.tools ?? [],
    images: (front.images ?? []).map(withSize),
    cover: withSize(front.cover),
    body: content.trim(),
  };
}

/** Newest first by date, drafts last. Within a date: by order, start date, then name. */
function compareProjects(a: Project, b: Project): number {
  if (a.date !== b.date) {
    if (a.date === null) return 1;
    if (b.date === null) return -1;
    return a.date < b.date ? 1 : -1;
  }
  const aOrder = a.order ?? Number.MAX_SAFE_INTEGER;
  const bOrder = b.order ?? Number.MAX_SAFE_INTEGER;
  if (aOrder !== bOrder) return aOrder - bOrder;
  const aStart = a.startDate ?? a.date ?? "";
  const bStart = b.startDate ?? b.date ?? "";
  if (aStart !== bStart) return aStart < bStart ? 1 : -1;
  return a.project.localeCompare(b.project);
}

let cache: Project[] | undefined;

/** Every project, drafts included, newest first. */
export function getAllProjects(): Project[] {
  cache ??= readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readProject)
    .sort(compareProjects);
  return cache;
}

/** Published projects (those with a date), newest first. */
export function getProjects(): Project[] {
  return getAllProjects().filter((project) => project.date !== null);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function toSummary(project: Project): ProjectSummary {
  const { slug, role, categories, years, summary, cover } = project;
  return {
    slug,
    project: project.project,
    role,
    categories,
    years,
    summary,
    cover,
  };
}
