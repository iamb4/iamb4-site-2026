import Image from "next/image";
import { cn } from "@/lib/utils";
import type { SizedImage } from "@/types/project";

type ProjectImageProps = {
  image: SizedImage;
  /** Sizing and aspect ratio, e.g. "aspect-video w-full". */
  className?: string;
  /** The image's displayed width, for choosing a file size. */
  sizes: string;
  /** Load straight away: for the image at the top of the page. */
  preload?: boolean;
  /** Show the whole image at its own aspect ratio (and at most its own width) instead of cropping. */
  natural?: boolean;
};

/**
 * A project image, cropped to its box (keeping `focus`) unless `natural`.
 * The 1px inset outline in the background colour matches Figma's FPO image,
 * keeping a crisp edge where images meet.
 */
export function ProjectImage({
  image,
  className,
  sizes,
  preload,
  natural,
}: ProjectImageProps) {
  const shared = {
    src: image.src,
    alt: image.alt,
    sizes,
    preload,
    quality: 90,
    // SVG placeholders don't go through the image optimizer.
    unoptimized: image.src.endsWith(".svg"),
  };
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted outline-1 -outline-offset-1 outline-background",
        // Uncropped images never grow past their own width, so small ones stay sharp.
        natural && "mx-auto w-full",
        className,
      )}
      style={natural ? { maxWidth: image.width } : undefined}
    >
      {natural ? (
        <Image
          {...shared}
          width={image.width}
          height={image.height}
          className="h-auto w-full"
        />
      ) : (
        <Image
          {...shared}
          fill
          className="object-cover"
          style={{ objectPosition: image.focus }}
        />
      )}
    </div>
  );
}
