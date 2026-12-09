import { ProjectImage } from "@/components/project/ProjectImage";
import { formatYears } from "@/lib/work";
import type { Project } from "@/types/project";

/** Figma: Project page — Editorial › Cover. The image, overlapped by the title block. */
export function ProjectCover({
  project,
  number,
}: {
  project: Project;
  number: number;
}) {
  return (
    <header className="flex flex-col">
      <ProjectImage
        image={project.cover}
        className="aspect-video w-full"
        sizes="(min-width: 1232px) 1016px, 100vw"
        preload
      />
      <div className="relative -mt-25.5 flex w-full max-w-140 flex-col gap-3 bg-primary p-11 text-primary-foreground">
        <p className="text-caption">
          {String(number).padStart(2, "0")} · {formatYears(project.years)}
        </p>
        <h1 className="text-display-large">{project.project}</h1>
        {project.role.length > 0 && (
          <p className="text-card-tagline">{project.role.join(", ")}</p>
        )}
      </div>
    </header>
  );
}
