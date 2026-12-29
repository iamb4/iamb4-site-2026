import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectImage } from "@/components/project/ProjectImage";
import { WorkCategories } from "@/components/sections/WorkCategories";
import { cn } from "@/lib/utils";
import { formatYears } from "@/lib/work";
import type { ProjectSummary } from "@/types/project";

type ProjectCardProps = {
  project: ProjectSummary;
  /** Position in the list, from 1. Even numbers put the image on the left. */
  number: number;
  href: string;
  className?: string;
};

/**
 * Figma: Home cards — Editorial. The cover image with an overlapping title
 * block; cards alternate sides down the list. Stacked below lg: the 680px
 * image needs more room than the content column has on tablets. On hover the
 * background lightens, the arrow moves and the category labels appear; side
 * by side, the title block also grows toward the image and its text follows.
 */
export function ProjectCard({
  project,
  number,
  href,
  className,
}: ProjectCardProps) {
  const flip = number % 2 === 0;
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col bg-card-muted transition-colors duration-500 hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:block lg:h-110",
        className,
      )}
    >
      <ProjectImage
        image={project.cover}
        className={cn(
          "aspect-17/11 w-full lg:absolute lg:top-0 lg:w-170",
          flip ? "lg:left-0" : "lg:right-0",
        )}
        sizes="(min-width: 1024px) 680px, 100vw"
      />
      {/* The box's color is a layer of its own, so it can grow without the text
          wrapping again. */}
      <div
        className={cn(
          "relative text-primary-foreground before:absolute before:inset-0 before:bg-primary before:transition-[inset] before:duration-500 before:ease-out lg:absolute lg:top-8 lg:w-110",
          flip
            ? "lg:right-0 lg:motion-safe:group-hover:before:-left-3 lg:motion-safe:group-focus-visible:before:-left-3"
            : "lg:left-0 lg:motion-safe:group-hover:before:-right-3 lg:motion-safe:group-focus-visible:before:-right-3",
        )}
      >
        <div
          className={cn(
            "relative flex flex-col gap-3 p-6 transition-transform duration-500 ease-out lg:px-11 lg:py-6",
            flip
              ? "lg:motion-safe:group-hover:-translate-x-3 lg:motion-safe:group-focus-visible:-translate-x-3"
              : "lg:motion-safe:group-hover:translate-x-3 lg:motion-safe:group-focus-visible:translate-x-3",
          )}
        >
          <WorkCategories categories={project.categories} />
          <p className="text-caption">
            {String(number).padStart(2, "0")} · {formatYears(project.years)}
          </p>
          <h3 className="text-display-small">{project.project}</h3>
          {project.role.length > 0 && (
            <p className="text-card-tagline">{project.role.join(", ")}</p>
          )}
          {project.summary && (
            <p className="text-card-description">{project.summary}</p>
          )}
          <ArrowRight
            aria-hidden="true"
            className="mt-3 size-5 lg:mt-0 transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
