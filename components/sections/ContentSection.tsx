import type { ReactNode } from "react";
import { ContentBlocks } from "@/components/sections/ContentBlocks";
import { HeadlineAndCopy } from "@/components/sections/HeadlineCopy";
import type { ContentBlock } from "@/types/content";

type ContentSectionProps = {
  title: string;
  /** Anchor for links to the section, e.g. "work" for /#work. */
  id?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  blocks: ContentBlock[];
  children?: ReactNode;
};

export function ContentSection({
  title,
  id,
  as = "h2",
  blocks,
  children,
}: ContentSectionProps) {
  return (
    <section id={id} className="scroll-mt-6 not-first:mt-16">
      <HeadlineAndCopy title={title} as={as}>
        <div>
          <ContentBlocks blocks={blocks} />
        </div>
        {children}
      </HeadlineAndCopy>
    </section>
  );
}
