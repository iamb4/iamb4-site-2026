import type { ContentBlock } from "@/types/content";

export const workCopy: ContentBlock[] = [
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "These projects range from in-house work at Twitter to startups and my own clients: product platforms, design systems and websites, plus brand and design work from earlier in my career. Recent work comes first. Drag the timeline back or pick a category to explore more.",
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
