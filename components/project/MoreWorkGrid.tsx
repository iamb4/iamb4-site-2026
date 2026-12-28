import Link from "next/link";
import { ProjectImage } from "@/components/project/ProjectImage";
import { formatYears } from "@/lib/work";
import type { ProjectSummary } from "@/types/project";

/**
 * Figma: Project page — Editorial › More work. Square tiles of the newest
 * other projects, then a link back to the full list.
 */
export function MoreWorkGrid({ items }: { items: ProjectSummary[] }) {
  return (
    <section aria-labelledby="more-work" className="flex flex-col gap-9">
      <h2 id="more-work" className="text-card-title text-foreground">
        More work
      </h2>
      <ul className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/work/${item.slug}`}
              className="relative block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ProjectImage
                image={item.cover}
                className="aspect-square w-full"
                sizes="(min-width: 1232px) 251px, 50vw"
              />
              <span className="absolute bottom-0 left-0 flex min-h-17 w-2/3 min-w-min flex-col gap-0.5 bg-primary p-3 text-primary-foreground">
                <span className="text-label">{item.project}</span>
                <span className="text-caption text-primary-foreground/70">
                  {formatYears(item.years)}
                </span>
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/#work"
            className="flex aspect-square items-center justify-center border border-border text-label text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            All work →
          </Link>
        </li>
      </ul>
    </section>
  );
}
