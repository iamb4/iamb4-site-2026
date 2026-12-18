import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ImageSequence } from "@/components/project/ImageSequence";
import {
  BackLink,
  BackLinkView,
  MoreWork,
} from "@/components/project/MoreWork";
import { MoreWorkGrid } from "@/components/project/MoreWorkGrid";
import { ProjectCover } from "@/components/project/ProjectCover";
import {
  ProjectDetails,
  ProjectOverview,
} from "@/components/project/ProjectOverview";
import { getProject, getProjects, toSummary } from "@/lib/projects";
import { getYearBounds } from "@/lib/work";
import { defaultFilters, pickMoreWork } from "@/lib/work-filters";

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
    ? { title: `${project.project} · iamb4`, description: project.summary }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = getProject(slug);
  if (!project) notFound();

  const summaries = projects.map(toSummary);
  const bounds = getYearBounds(projects);
  // Shown until the browser has read the filters from the URL.
  const defaults = defaultFilters(bounds);
  const fallback = pickMoreWork(summaries, slug, defaults);

  return (
    <div className="flex min-h-screen gap-16 py-8 md:py-22">
      <aside className="sticky top-6 hidden w-30 shrink-0 self-start md:block">
        <Link href="/" aria-label="Home">
          <Image src="/b4-logo.svg" alt="" width={120} height={120} />
        </Link>
      </aside>
      <article className="flex min-w-0 flex-1 flex-col gap-11 md:gap-22">
        <Suspense fallback={<BackLinkView href="/#work" />}>
          <BackLink bounds={bounds} />
        </Suspense>
        <ProjectCover project={project} number={index + 1} />
        <ProjectOverview project={project} />
        <ProjectDetails project={project} />
        <ImageSequence images={project.images} />
        <Suspense
          fallback={
            <MoreWorkGrid
              {...fallback}
              filters={defaults}
              query=""
              bounds={bounds}
            />
          }
        >
          <MoreWork projects={summaries} current={slug} bounds={bounds} />
        </Suspense>
      </article>
    </div>
  );
}
