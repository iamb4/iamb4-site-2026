import { createCn } from "cn/config";
import { TEXT_STYLES } from "@/lib/text-styles.generated";

// Figma text styles (`text-heading-section`, `text-card-title`, …) set size,
// line height, tracking and weight together. Register them as their own group
// so a text style replaces earlier classes for any of those, and so `cn`
// doesn't mistake them for text colors.
export const cn = createCn({
  extend: {
    classGroups: { "text-style": [{ text: TEXT_STYLES }] },
    conflictingClassGroups: {
      "text-style": ["font-size", "leading", "tracking", "font-weight"],
    },
  },
});
