import { describe, expect, it } from "vitest";
import { layoutImages } from "@/lib/project-layout";
import type { SizedImage } from "@/types/project";

const wide = (src: string, extra: Partial<SizedImage> = {}): SizedImage => ({
  src,
  alt: src,
  width: 1600,
  height: 900,
  ...extra,
});
const tall = (src: string, extra: Partial<SizedImage> = {}): SizedImage => ({
  src,
  alt: src,
  width: 900,
  height: 1200,
  ...extra,
});
const kinds = (images: SizedImage[]) => layoutImages(images).map((r) => r.kind);

describe("layoutImages", () => {
  it("has no rows for no gallery images (a cover-only project)", () => {
    expect(layoutImages([])).toEqual([]);
  });

  it("puts a wide image full width", () => {
    expect(kinds([wide("a")])).toEqual(["full"]);
  });

  it("pairs two tall images in a row", () => {
    expect(kinds([tall("a"), tall("b")])).toEqual(["pair"]);
  });

  it("shows a tall image with no partner on its own", () => {
    expect(kinds([tall("a"), wide("b"), tall("c")])).toEqual([
      "single",
      "full",
      "single",
    ]);
  });

  it("makes an image with a note a spread, numbered and alternating sides", () => {
    const rows = layoutImages([
      wide("a", { note: { text: "one" } }),
      wide("b"),
      tall("c", { note: { text: "two" } }),
    ]);
    expect(rows).toEqual([
      expect.objectContaining({ kind: "spread", number: 1, flip: false }),
      expect.objectContaining({ kind: "full" }),
      expect.objectContaining({ kind: "spread", number: 2, flip: true }),
    ]);
  });

  it("follows a layout override", () => {
    expect(
      kinds([wide("a", { layout: "pair" }), wide("b", { layout: "pair" })]),
    ).toEqual(["pair"]);
    expect(kinds([tall("a", { layout: "full" })])).toEqual(["full"]);
  });
});
