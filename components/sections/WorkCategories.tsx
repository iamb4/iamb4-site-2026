import {
  Code2,
  Fingerprint,
  type LucideIcon,
  Paintbrush,
  Shirt,
} from "lucide-react";
import type { WorkItemCategory } from "@/data/work";

const CATEGORIES: Record<
  WorkItemCategory,
  { label: string; Icon: LucideIcon }
> = {
  design: { label: "Design", Icon: Paintbrush },
  engineering: { label: "Engineering", Icon: Code2 },
  identity: { label: "Identity", Icon: Fingerprint },
  apparel: { label: "Apparel", Icon: Shirt },
};

/**
 * What was done on a project, as icons. Their names fade in when the
 * surrounding `group` is hovered or focused, and are always there for screen
 * readers. Phones show only the icons: four names don't fit on one line there.
 */
export function WorkCategories({
  categories,
}: {
  categories: WorkItemCategory[];
}) {
  if (categories.length === 0) return null;
  return (
    <p className="flex items-center gap-3">
      {categories.map((category) => {
        const { Icon } = CATEGORIES[category];
        return (
          <Icon key={category} aria-hidden="true" className="size-6 shrink-0" />
        );
      })}
      <span className="sr-only text-label opacity-0 sm:not-sr-only sm:whitespace-nowrap transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        {categories.map((category) => CATEGORIES[category].label).join(", ")}
      </span>
    </p>
  );
}
