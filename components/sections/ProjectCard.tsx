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
 * block; cards alternate sides down the list. Stacked below lg: the 680px
 * image needs more room than the content column has on tablets.
 */
export function ProjectCard({ project, number, href }: ProjectCardProps) {
  const flip = number % 2 === 0;
  return (
    <Link
      href={href}
      className="group relative flex flex-col bg-card-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:block lg:h-110"
    >
      <ProjectImage
        image={project.cover}
        className={cn(
          "aspect-17/11 w-full lg:absolute lg:top-0 lg:w-170",
          flip ? "lg:left-0" : "lg:right-0",
        )}
        sizes="(min-width: 1024px) 680px, 100vw"
      />
      <div
        className={cn(
          "relative flex flex-col gap-3 bg-primary p-6 text-primary-foreground lg:absolute lg:p-11 lg:top-1/2 lg:w-110 lg:-translate-y-1/2",
          flip ? "lg:right-0" : "lg:left-0",
        )}
      >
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
      </div>
    </Link>
  );
}
