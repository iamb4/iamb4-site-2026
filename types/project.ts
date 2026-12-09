import type { WorkItemCategory } from "@/data/work";
import type { ContentBlock } from "@/types/content";

/** A date as "YYYY", "YYYY-MM" or "YYYY-MM-DD". Sorts correctly as a string. */
export type ProjectDate = string;

export type ProjectImage = {
  /** Path under `public/` (e.g. "/fpo/fpo-16x9.svg") or a full URL. */
  src: string;
  /** Describes the image for screen readers. Required. */
  alt: string;
  caption?: string;
};

export type Collaborator = {
  name: string;
  /** How they were involved, e.g. "Agency", "Photography". */
  role?: string;
};

export type Project = {
  /** Project name, shown as the title. */
  project: string;
  /** URL segment: /work/<slug>. Lowercase, hyphenated, unique. */
  slug: string;
  /** Job titles on the project, shown as the tagline, e.g. "Creative Director". */
  role: string[];
  /** Kinds of work. Drives the category filter and the card icons. */
  categories: WorkItemCategory[];
  client: string;
  /** Project date; the list is sorted newest first by this. Null until known. */
  date: ProjectDate | null;
  /** Start of a multi-year project. Omit or null for a single date. */
  startDate?: ProjectDate | null;
  /** One or two sentences for the home page card. */
  summary: string;
  /** Formatted text for the project page. */
  description: ContentBlock[];
  /** Image for the home page card and the top of the project page. */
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
