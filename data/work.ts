import type { ContentBlock } from "@/types/content";

export const workCopy: ContentBlock[] = [
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "Product platforms, design systems and websites for in-house teams, startups and my own clients, plus brand and design work from earlier in my career. Use the timeline and categories to explore.",
      },
    ],
  },
];

export type WorkItemCategory =
  | "design"
  | "engineering"
  | "identity"
  | "apparel";

export const ALL_WORK_CATEGORIES: WorkItemCategory[] = [
  "design",
  "engineering",
  "identity",
  "apparel",
];

export const WORK_CATEGORY_LABELS: Record<WorkItemCategory, string> = {
  design: "Design",
  engineering: "Engineering",
  identity: "Identity",
  apparel: "Apparel",
};
