import { Code2, Fingerprint, Paintbrush, Shirt } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { WorkItemCategory } from "@/data/work";
import { formatYears } from "@/lib/work";

const categoryIcons: Record<WorkItemCategory, typeof Paintbrush> = {
  design: Paintbrush,
  development: Code2,
  identity: Fingerprint,
  apparel: Shirt,
};

type WorkCardProps = {
  tagline: string;
  title: string;
  description: string;
  categories: WorkItemCategory[];
  years: number[];
};

export function WorkCard({
  tagline,
  title,
  description,
  categories,
  years,
}: WorkCardProps) {
  return (
    <Card className="h-95 justify-between gap-0 overflow-hidden rounded-none border-0 px-11 pt-11 pb-9.5 shadow-none">
      <CardHeader className="gap-2 px-0">
        <CardDescription className="text-card-tagline text-card-foreground">
          {tagline}
        </CardDescription>
        <CardTitle className="text-card-title">{title}</CardTitle>
        <CardAction className="text-caption text-muted-foreground">
          {formatYears(years)}
        </CardAction>
      </CardHeader>
      <CardContent className="flex max-w-125 flex-col gap-4.75 px-0">
        <div className="flex gap-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            return <Icon key={category} className="size-6" />;
          })}
        </div>
        <Separator className="w-45.5" />
        <p className="text-card-description text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
