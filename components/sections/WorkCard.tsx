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

const categoryIcons: Record<WorkItemCategory, typeof Paintbrush> = {
  design: Paintbrush,
  development: Code2,
  identity: Fingerprint,
  apparel: Shirt,
};

function formatYears(years: number[]) {
  const sorted = [...years].sort((a, b) => a - b);
  if (sorted.length <= 1) return String(sorted[0]);
  return `${sorted[0]}–${sorted[sorted.length - 1]}`;
}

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
    <Card className="h-95 overflow-hidden rounded-none shadow-none">
      <CardHeader>
        <CardDescription>{tagline}</CardDescription>
        <CardTitle className="text-3xl">{title}</CardTitle>
        <CardAction className="text-sm text-muted-foreground">
          {formatYears(years)}
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex gap-3 text-muted-foreground">
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            return <Icon key={category} className="size-5" />;
          })}
        </div>
        <Separator className="mb-6" />
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
