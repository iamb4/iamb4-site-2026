import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageSequence } from "@/components/project/ImageSequence";
import { MoreWorkGrid } from "@/components/project/MoreWorkGrid";
import { ProjectCover } from "@/components/project/ProjectCover";
import {
  ProjectDetails,
  ProjectOverview,
} from "@/components/project/ProjectOverview";
import { getProject, getProjects, toSummary } from "@/lib/projects";
import { pickMoreWork } from "@/lib/work";

// Figma: "Project page — Editorial" (and its 1- and 2-image versions) on Final.

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

// Written out rather than Next's generated PageProps, which only exists after a
// build and so fails a type check that runs first (as CI does).
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? {
        title: project.project,
        description: project.summary,
        alternates: { canonical: `/work/${slug}` },
      }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = getProject(slug);
  if (!project) notFound();

  const moreWork = pickMoreWork(projects.map(toSummary), slug);

  return (
    <div className="flex min-h-screen gap-16 py-8 md:py-22">
      <aside className="sticky top-6 hidden w-30 shrink-0 self-start md:block">
        <Link href="/" aria-label="Home">
          <Image src="/b4-logo.svg" alt="" width={120} height={120} />
        </Link>
      </aside>
      <article className="flex min-w-0 flex-1 flex-col gap-11 md:gap-22">
        <Link
          href="/#work"
          className="self-start text-label text-muted-foreground"
        >
          ← All work
        </Link>
        <ProjectCover project={project} number={index + 1} />
        <ProjectOverview project={project} />
        <ProjectDetails project={project} />
        <ImageSequence images={project.images} />
        <MoreWorkGrid items={moreWork} />
      </article>
    </div>
  );
}
