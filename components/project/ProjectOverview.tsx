import { Markdown } from "@/components/project/Markdown";
import { formatYears } from "@/lib/work";
import type { Project } from "@/types/project";

/** Figma: Project page — Editorial › Overview. Summary as the lead, then the description. */
export function ProjectOverview({ project }: { project: Project }) {
  return (
    <section className="flex flex-col gap-7 md:flex-row md:gap-16">
      <h2 className="text-card-title text-foreground md:w-60 md:shrink-0">
        Overview
      </h2>
      <div className="flex flex-col gap-7">
        {project.summary && (
          <p className="text-body-copy text-foreground">{project.summary}</p>
        )}
        {project.body && <Markdown>{project.body}</Markdown>}
      </div>
    </section>
  );
}

/** Figma: Project page — Editorial › Details. Client, role, year and collaborators, leaving out any that are empty. */
export function ProjectDetails({ project }: { project: Project }) {
  const details = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role.join(", ") },
    { label: "Year", value: formatYears(project.years) },
    {
      label: "With",
      value: project.collaborators
        .map((c) => (c.role ? `${c.name} (${c.role})` : c.name))
        .join(", "),
    },
  ].filter(({ value }) => value);
  return (
    <dl className="grid grid-cols-2 gap-7 border-t border-border pt-7 md:grid-cols-4">
      {details.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-caption text-muted-foreground">{label}</dt>
          <dd className="text-label text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
