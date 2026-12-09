import { ProjectImage } from "@/components/project/ProjectImage";
import { type ImageRow, layoutImages } from "@/lib/project-layout";
import { cn } from "@/lib/utils";
import type { SizedImage } from "@/types/project";

const FULL = "(min-width: 1232px) 1016px, 100vw";
const HALF = "(min-width: 1232px) 494px, 50vw";

function Caption({ image }: { image: SizedImage }) {
  return image.caption ? (
    <p className="text-caption text-muted-foreground">{image.caption}</p>
  ) : null;
}

function Row({ row }: { row: ImageRow }) {
  switch (row.kind) {
    // Figma: Full width. The whole image, uncropped, with an optional caption.
    case "full":
      return (
        <figure className="flex flex-col gap-3">
          <ProjectImage image={row.image} sizes={FULL} natural />
          <Caption image={row.image} />
        </figure>
      );
    // Figma: Pair. Two tall images side by side, cropped to 3:4.
    case "pair":
      return (
        <div className="grid grid-cols-2 gap-7">
          {(["left", "right"] as const).map((side, i) => (
            <figure key={side} className="flex flex-col gap-3">
              <ProjectImage
                image={row.images[i]}
                className="aspect-3/4"
                sizes={HALF}
              />
              <Caption image={row.images[i]} />
            </figure>
          ))}
        </div>
      );
    // A tall image with no partner: centred at the pair width.
    case "single":
      return (
        <figure className="mx-auto flex w-full max-w-123.5 flex-col gap-3">
          <ProjectImage image={row.image} sizes={HALF} natural />
          <Caption image={row.image} />
        </figure>
      );
    // Figma: Spread 01. / 02. Image (4:3) beside a numbered note, alternating sides.
    case "spread":
      return (
        <figure
          className={cn(
            "flex flex-col gap-11 md:flex-row md:items-end",
            row.flip && "md:flex-row-reverse",
          )}
        >
          <ProjectImage
            image={row.image}
            className="aspect-4/3 w-full md:w-152 md:shrink-0"
            sizes="(min-width: 1232px) 608px, 100vw"
          />
          <figcaption className="flex flex-col gap-3">
            <p className="text-display-medium text-foreground">
              {String(row.number).padStart(2, "0")}.
            </p>
            {row.image.note?.title && (
              <p className="text-card-title text-foreground">
                {row.image.note.title}
              </p>
            )}
            <p className="text-card-description text-muted-foreground">
              {row.image.note?.text ?? row.image.caption}
            </p>
          </figcaption>
        </figure>
      );
  }
}

/** The project's gallery, laid out from each image's shape (see lib/project-layout.ts). */
export function ImageSequence({ images }: { images: SizedImage[] }) {
  return layoutImages(images).map((row) => <Row key={row.id} row={row} />);
}
