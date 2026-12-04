// biome-ignore-all lint/suspicious/noArrayIndexKey: blocks are static content that is never reordered, so index keys are stable.
import type { ContentBlock } from "@/types/content";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, i) => {
    const blockText = block.content.map((c) => c.text).join("");
    if (block.type === "paragraph")
      return (
        <p
          key={i}
          className="mb-6 text-2xl leading-relaxed text-muted-foreground last:mb-0"
        >
          {blockText}
        </p>
      );
    if (block.type === "ul")
      return (
        <ul
          key={i}
          className="mb-6 list-disc space-y-2 pl-6 text-2xl leading-relaxed text-muted-foreground last:mb-0"
        >
          {block.content.map((c, j) => (
            <li key={j}>{c.text}</li>
          ))}
        </ul>
      );
    const HTag = block.type as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    return (
      <HTag
        key={i}
        className="mb-6 text-4xl font-bold tracking-tight text-foreground"
      >
        {blockText}
      </HTag>
    );
  });
}
