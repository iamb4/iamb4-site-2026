import type { SizedImage } from "@/types/project";

/** One row of the project page's image sequence. `id` is its position. */
export type ImageRow = { id: number } & (
  | { kind: "full"; image: SizedImage }
  | { kind: "pair"; images: [SizedImage, SizedImage] }
  /** A tall image with no partner, shown alone at the pair width. */
  | { kind: "single"; image: SizedImage }
  /** An image beside a numbered note. `flip` puts the note on the left. */
  | { kind: "spread"; image: SizedImage; number: number; flip: boolean }
);

const isTall = (image: SizedImage) => image.height > image.width;

function autoLayout(image: SizedImage) {
  if (image.layout) return image.layout;
  if (image.note) return "spread";
  return isTall(image) ? "pair" : "full";
}

/**
 * Lays out gallery images from their shape, so a project with any number of
 * images fills its rows: wide images go full width, two tall images in a row
 * share one, an image with a note becomes a spread (alternating sides), and a
 * tall image with no partner sits alone. `layout` on an image overrides this.
 */
export function layoutImages(images: SizedImage[]): ImageRow[] {
  const rows: ImageRow[] = [];
  let spreads = 0;
  for (let i = 0; i < images.length; i++) {
    const image = images[i];
    const layout = autoLayout(image);
    if (layout === "spread") {
      rows.push({
        id: rows.length,
        kind: "spread",
        image,
        number: spreads + 1,
        flip: spreads % 2 === 1,
      });
      spreads++;
    } else if (layout === "pair") {
      const next = images[i + 1];
      if (next && autoLayout(next) === "pair") {
        rows.push({ id: rows.length, kind: "pair", images: [image, next] });
        i++;
      } else {
        rows.push({ id: rows.length, kind: "single", image });
      }
    } else {
      rows.push({ id: rows.length, kind: "full", image });
    }
  }
  return rows;
}
