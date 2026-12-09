import type { ContentBlock } from "@/types/content";

export const workCopy: ContentBlock[] = [
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla id sollicitudin nisl. Nullam quam ante, rhoncus eget malesuada in, facilisis eget urna. Duis vel sollicitudin urna. In non neque in sem maximus scelerisque. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla id sollicitudin nisl.",
      },
    ],
  },
];

export type WorkItemCategory =
  | "design"
  | "development"
  | "identity"
  | "apparel";

export const ALL_WORK_CATEGORIES: WorkItemCategory[] = [
  "design",
  "development",
  "identity",
  "apparel",
];

export const WORK_CATEGORY_LABELS: Record<WorkItemCategory, string> = {
  design: "Design",
  development: "Development",
  identity: "Identity",
  apparel: "Apparel",
};
