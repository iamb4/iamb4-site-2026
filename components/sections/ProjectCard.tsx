import Link from "next/link";
import { ProjectImage } from "@/components/project/ProjectImage";
import { cn } from "@/lib/utils";
import { formatYears } from "@/lib/work";
import type { ProjectSummary } from "@/types/project";

type ProjectCardProps = {
  project: ProjectSummary;
  /** Position in the list, from 1. Even numbers put the image on the left. */
  number: number;
  href: string;
};

/**
 * Figma: Home cards — Editorial. The cover image with an overlapping title
 * block; cards alternate sides down the list.
 */
export function ProjectCard({ project, number, href }: ProjectCardProps) {
  const flip = number % 2 === 0;
  return (
    <Link
      href={href}
      className="group relative flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:block md:h-110"
    >
      <ProjectImage
        image={project.cover}
        className={cn(
          "aspect-17/11 w-full md:absolute md:top-0 md:w-170",
          flip ? "md:left-0" : "md:right-0",
        )}
        sizes="(min-width: 1232px) 680px, 100vw"
      />
      <div
        className={cn(
          "relative flex flex-col gap-3 bg-primary p-11 text-primary-foreground md:absolute md:top-1/2 md:w-110 md:-translate-y-1/2",
          flip ? "md:right-0" : "md:left-0",
        )}
      >
        <p className="text-caption">
          {String(number).padStart(2, "0")} · {formatYears(project.years)}
        </p>
        <h3 className="text-display-small group-hover:underline group-hover:underline-offset-4">
          {project.project}
        </h3>
        {project.role.length > 0 && (
          <p className="text-card-tagline">{project.role.join(", ")}</p>
        )}
        {project.summary && (
          <p className="text-card-description">{project.summary}</p>
        )}
      </div>
    </Link>
  );
}
