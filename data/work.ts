import type { ContentBlock } from "@/types/content";

export const workCopy: ContentBlock[] = [
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "Product platforms, design systems and websites for in-house teams, startups and my own clients, plus brand and design work from earlier in my career.",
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
