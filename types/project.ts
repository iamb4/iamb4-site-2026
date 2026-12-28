import type { WorkItemCategory } from "@/data/work";

/** A date as "YYYY", "YYYY-MM" or "YYYY-MM-DD". Sorts correctly as a string. */
export type ProjectDate = string;

/** How an image sits in the project page's image sequence. */
export type ImageLayout = "full" | "pair" | "spread";

export type ProjectImage = {
  /** Path under `public/` (e.g. "/work/clarity/tasks.webp"). */
  src: string;
  /** Describes the image for screen readers. Required. */
  alt: string;
  /** One line shown under the image. */
  caption?: string;
  /**
   * Which part to keep when the image is cropped, as a CSS object-position,
   * e.g. "50% 20%" keeps the top. Defaults to the centre.
   */
  focus?: string;
  /** A short numbered note shown beside the image (a "spread"). */
  note?: { title?: string; text: string };
  /** Overrides the automatic layout choice. */
  layout?: ImageLayout;
};

/** An image with its pixel size, read from the file at build time. */
export type SizedImage = ProjectImage & { width: number; height: number };

export type Collaborator = {
  name: string;
  /** How they were involved, e.g. "Agency", "Photography". */
  role?: string;
};

/** The front matter of a project's Markdown file in `content/work/`. */
export type ProjectFrontMatter = {
  /** Project name, shown as the title. */
  project: string;
  /** Job titles on the project, shown as the tagline, e.g. "Creative Director". */
  role: string[];
  /** What was done on the project, shown as icons on the home card. */
  categories: WorkItemCategory[];
  client: string;
  /**
   * Project date; lists are sorted newest first by this. A project without a
   * date is a draft: it has no page and isn't listed.
   */
  date: ProjectDate | null;
  /** Start of a multi-year project. Omit for a single date. */
  startDate?: ProjectDate | null;
  /** Position among projects with the same date, lowest first; those without it come after. */
  order?: number;
  /** One or two sentences for the home page card and the page lead. */
  summary: string;
  /** Image for the home page card, the More work grid and the page top. */
  cover: ProjectImage;
  /** Gallery images for the project page, in order. */
  images: ProjectImage[];
  /** The live project, e.g. the client's site. Null if none. */
  liveUrl: string | null;
  /** Whether the live project is still online. Null if unknown or no site. */
  status: "live" | "offline" | null;
  /** Agencies, studios or people worked with. */
  collaborators: Collaborator[];
  /** Tools and technologies used. */
  tools: string[];
  /** The project's page on the old site, for redirects. Null if it had none. */
  oldUrl: string | null;
};

export type Project = Omit<ProjectFrontMatter, "cover" | "images"> & {
  /** URL segment: /work/<slug>. The Markdown file's name. */
  slug: string;
  /** The project description, as Markdown (the file's body). */
  body: string;
  /** Every year the project spans, oldest first. Empty for drafts. */
  years: number[];
  cover: SizedImage;
  images: SizedImage[];
};

/** What lists (home cards, More work) need from a project. */
export type ProjectSummary = Pick<
  Project,
  "slug" | "project" | "role" | "categories" | "years" | "summary" | "cover"
>;
