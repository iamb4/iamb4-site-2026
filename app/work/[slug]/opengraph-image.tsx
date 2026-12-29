import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import {
  PREVIEW_SIZE,
  previewColors,
  previewCover,
  previewFonts,
} from "@/lib/preview-image";
import { getProject, getProjects } from "@/lib/projects";
import { SITE_NAME } from "@/lib/site";
import { formatYears } from "@/lib/work";

export const alt = "Project cover with its title, year and role";
export const size = PREVIEW_SIZE;
export const contentType = "image/png";

// Built ahead of time, like the pages: the covers aren't on the server.
export const dynamicParams = false;
export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

/** The preview shown when a project is shared: its cover and title block. */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const [color, fonts, cover] = await Promise.all([
    previewColors(),
    previewFonts(),
    previewCover(project.cover),
  ]);
  const details = [formatYears(project.years), project.role.join(", ")];
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        width: "100%",
        height: "100%",
        fontFamily: "Inter",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: the image generator only draws <img> */}
      <img
        src={cover}
        alt=""
        {...size}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          width: 720,
          padding: 52,
          background: color("primary"),
          color: color("primary-foreground"),
          fontSize: 28,
          fontWeight: 500,
        }}
      >
        <div>{SITE_NAME}</div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: -2,
            lineHeight: 1,
          }}
        >
          {project.project}
        </div>
        <div>{details.filter(Boolean).join(" · ")}</div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
