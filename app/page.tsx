import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContentSection } from "@/components/sections/ContentSection";
import { WorkList } from "@/components/sections/WorkList";
import { about } from "@/data/about";
import { contact } from "@/data/contact";
import { welcome } from "@/data/welcome";
import { workCopy } from "@/data/work";
import { getProjects, toSummary } from "@/lib/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const items = getProjects().map(toSummary);

  return (
    <div className="flex min-h-screen flex-col gap-8 py-8 md:flex-row md:gap-16 md:py-22">
      <aside className="w-16 shrink-0 self-start md:sticky md:top-6 md:w-30">
        {/* left column; above the content on small screens */}
        <Image
          src="/b4-logo.svg"
          alt="B4 logo"
          width={120}
          height={120}
          className="size-16 md:size-30"
        />
      </aside>
      <section className="min-w-0 flex-1">
        {/* right column */}
        <ContentSection title="welcome" as="h1" blocks={welcome} />
        <ContentSection title="work" id="work" blocks={workCopy}>
          <WorkList items={items} />
        </ContentSection>
        <ContentSection title="about" blocks={about} />
        <ContentSection title="contact" id="contact" blocks={contact}>
          <ContactForm />
        </ContentSection>
      </section>
    </div>
  );
}
