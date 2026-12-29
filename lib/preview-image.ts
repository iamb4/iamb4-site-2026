import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { ProjectImage } from "@/types/project";

// Helpers for the link preview images (opengraph-image.tsx). They run at build
// time only. The image generator has no CSS variables, web fonts or WebP
// support, so colors, fonts and covers are read from their files here.

export const PREVIEW_SIZE = { width: 1200, height: 630 };

/** The light theme's colors from app/tokens.css, by variable name. */
export async function previewColors() {
  const css = await readFile(
    path.join(process.cwd(), "app/tokens.css"),
    "utf8",
  );
  const light = css.slice(css.indexOf(":root"), css.indexOf("}"));
  return (name: string) => {
    const value = light.match(new RegExp(`--${name}: ([^;]+);`))?.[1];
    if (!value) throw new Error(`app/tokens.css has no --${name}`);
    return value;
  };
}

export async function previewFonts() {
  const font = async (weight: 500 | 700) => ({
    name: "Inter",
    weight,
    data: await readFile(
      path.join(
        process.cwd(),
        "assets/fonts",
        `inter-latin-${weight}-normal.woff`,
      ),
    ),
  });
  return Promise.all([font(500), font(700)]);
}

export async function previewLogo() {
  const svg = await readFile(path.join(process.cwd(), "public/b4-logo.svg"));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

/** A project cover, cropped to the preview's size around its focus point. */
export async function previewCover({ src, focus = "50% 50%" }: ProjectImage) {
  const { width, height } = PREVIEW_SIZE;
  const [x, y] = focus
    .split(" ")
    .map((value) => Number.parseFloat(value) / 100);
  // Covers are only read at build time, so the bundler needn't trace them.
  const image = sharp(
    path.join(/* turbopackIgnore: true */ process.cwd(), "public", src),
  );
  const size = await image.metadata();
  const scale = Math.max(width / size.width, height / size.height);
  const scaled = {
    width: Math.ceil(size.width * scale),
    height: Math.ceil(size.height * scale),
  };
  const jpeg = await image
    .resize(scaled)
    .extract({
      left: Math.round((scaled.width - width) * x),
      top: Math.round((scaled.height - height) * y),
      width,
      height,
    })
    .flatten({ background: "white" })
    .jpeg({ quality: 90 })
    .toBuffer();
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}
