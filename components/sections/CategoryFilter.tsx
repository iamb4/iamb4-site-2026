"use client";

import { Code2, Fingerprint, Paintbrush, Shirt } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { WORK_CATEGORY_LABELS, type WorkItemCategory } from "@/data/work";

const categoryIcons: Record<WorkItemCategory, typeof Paintbrush> = {
  design: Paintbrush,
  engineering: Code2,
  identity: Fingerprint,
  apparel: Shirt,
};

type CategoryFilterProps = {
  categories: WorkItemCategory[];
  value: WorkItemCategory[];
  onValueChange: (value: WorkItemCategory[]) => void;
};

export function CategoryFilter({
  categories,
  value,
  onValueChange,
}: CategoryFilterProps) {
  return (
    <ToggleGroup
      type="multiple"
      variant="outline"
      spacing={2}
      value={value}
      onValueChange={(next: string[]) =>
        onValueChange(next as WorkItemCategory[])
      }
      className="flex-wrap justify-start"
    >
      {categories.map((category) => {
        const Icon = categoryIcons[category];
        return (
          <ToggleGroupItem
            key={category}
            value={category}
            aria-label={WORK_CATEGORY_LABELS[category]}
            className="gap-2 rounded-full border-foreground/20 text-muted-foreground data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary/90 data-[state=on]:hover:text-primary-foreground"
          >
            <Icon className="size-4" />
            {WORK_CATEGORY_LABELS[category]}
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
