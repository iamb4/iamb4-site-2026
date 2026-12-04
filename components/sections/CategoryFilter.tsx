"use client";

import { Code2, Fingerprint, Paintbrush, Shirt } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { WorkItemCategory } from "@/data/work";

const categoryIcons: Record<WorkItemCategory, typeof Paintbrush> = {
  design: Paintbrush,
  development: Code2,
  identity: Fingerprint,
  apparel: Shirt,
};

const categoryLabels: Record<WorkItemCategory, string> = {
  design: "Design",
  development: "Development",
  identity: "Identity",
  apparel: "Apparel",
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
      className="mb-10 flex-wrap justify-start"
    >
      {categories.map((category) => {
        const Icon = categoryIcons[category];
        return (
          <ToggleGroupItem
            key={category}
            value={category}
            aria-label={categoryLabels[category]}
            className="gap-2 rounded-full"
          >
            <Icon className="size-4" />
            {categoryLabels[category]}
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
