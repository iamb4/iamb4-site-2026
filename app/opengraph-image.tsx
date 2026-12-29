import { ImageResponse } from "next/og";
import {
  PREVIEW_SIZE,
  previewColors,
  previewFonts,
  previewLogo,
} from "@/lib/preview-image";
import { SITE_NAME, SITE_TITLE } from "@/lib/site";

export const alt = SITE_TITLE;
export const size = PREVIEW_SIZE;
export const contentType = "image/png";

/** The preview shown when the home page is shared. */
export default async function Image() {
  const [color, fonts, logo] = await Promise.all([
    previewColors(),
    previewFonts(),
    previewLogo(),
  ]);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 88,
        background: color("background"),
        color: color("foreground"),
        fontFamily: "Inter",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: the image generator only draws <img> */}
      <img src={logo} alt="" width={160} height={161} />
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
          {SITE_NAME}
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 500,
            letterSpacing: -0.6,
            color: color("muted-foreground"),
          }}
        >
          Software engineer in San Francisco
        </div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
