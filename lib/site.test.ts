import { describe, expect, it } from "vitest";
import { siteUrl } from "@/lib/site";

describe("siteUrl", () => {
  const vercel = {
    VERCEL_PROJECT_PRODUCTION_URL: "iamb4.com",
    VERCEL_URL: "iamb4-abc123.vercel.app",
  };

  it("uses the production domain in production", () => {
    expect(siteUrl({ ...vercel, VERCEL_ENV: "production" }).href).toBe(
      "https://iamb4.com/",
    );
  });

  it("uses the deployment's own address for previews", () => {
    expect(siteUrl({ ...vercel, VERCEL_ENV: "preview" }).href).toBe(
      "https://iamb4-abc123.vercel.app/",
    );
  });

  it("falls back to localhost outside Vercel", () => {
    expect(siteUrl({}).href).toBe("http://localhost:3000/");
  });
});
