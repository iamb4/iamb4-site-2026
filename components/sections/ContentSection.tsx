import { ReactNode } from "react";
import { ContentBlock } from "@/types/content";
import { HeadlineAndCopy } from "@/components/sections/HeadlineCopy";
import { ContentBlocks } from "@/components/sections/ContentBlocks";

type ContentSectionProps = {
  title: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  blocks: ContentBlock[];
  children?: ReactNode;
};

export function ContentSection({
  title,
  as = "h2",
  blocks,
  children,
}: ContentSectionProps) {
  return (
    <section>
      <HeadlineAndCopy title={title} as={as}>
        <ContentBlocks blocks={blocks} />
        {children}
      </HeadlineAndCopy>
    </section>
  );
}
