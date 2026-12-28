import type { ContentBlock } from "@/types/content";

export const workCopy: ContentBlock[] = [
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "Product platforms, design systems and websites, plus some earlier brand and design work.",
      },
    ],
  },
];

export type WorkItemCategory =
  "design" | "engineering" | "identity" | "apparel";

export const ALL_WORK_CATEGORIES: WorkItemCategory[] = [
  "design",
  "engineering",
  "identity",
  "apparel",
];
