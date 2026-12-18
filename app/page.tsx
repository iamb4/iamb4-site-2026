import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContentSection } from "@/components/sections/ContentSection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WorkList } from "@/components/sections/WorkList";
import { about } from "@/data/about";
import { contact } from "@/data/contact";
import { welcome } from "@/data/welcome";
import { workCopy } from "@/data/work";
import { getProjects, toSummary } from "@/lib/projects";
import { filterWork, getYearBounds } from "@/lib/work";
import { defaultFilters } from "@/lib/work-filters";

export default function Home() {
  const projects = getProjects();
  const items = projects.map(toSummary);
  const bounds = getYearBounds(projects);
  // Shown until the browser has read the filters from the URL.
  const { range, categories } = defaultFilters(bounds);
  const firstCards = filterWork(items, range, categories).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col gap-8 py-8 md:flex-row md:gap-16 md:py-22">
      <aside className="w-16 shrink-0 self-start md:sticky md:top-6 md:w-30">
        {/* left column; above the content on small screens */}
        <Image
          src="/b4-logo.svg"
          alt="logo image"
          width={120}
          height={120}
          className="size-16 md:size-30"
        />
      </aside>
      <section className="min-w-0 flex-1">
        {/* right column */}
        <ContentSection title="welcome" as="h1" blocks={welcome} />
        <ContentSection title="work" id="work" blocks={workCopy}>
          <Suspense
            fallback={
              <div className="mt-11 flex flex-col gap-16">
                {firstCards.map((item, i) => (
                  <ProjectCard
                    key={item.slug}
                    project={item}
                    number={i + 1}
                    href={`/work/${item.slug}`}
                  />
                ))}
              </div>
            }
          >
            <WorkList items={items} bounds={bounds} />
          </Suspense>
        </ContentSection>
        <ContentSection title="about" blocks={about} />
        <ContentSection title="contact" id="contact" blocks={contact}>
          <ContactForm />
        </ContentSection>
      </section>
    </div>
  );
}
