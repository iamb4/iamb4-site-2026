import { describe, expect, it } from "vitest";
import { allowIndexing } from "@/lib/indexing";

describe("allowIndexing", () => {
  it("allows only production with ALLOW_INDEXING=true", () => {
    expect(
      allowIndexing({ VERCEL_ENV: "production", ALLOW_INDEXING: "true" }),
    ).toBe(true);
  });

  it("blocks production until ALLOW_INDEXING is set", () => {
    expect(allowIndexing({ VERCEL_ENV: "production" })).toBe(false);
    expect(
      allowIndexing({ VERCEL_ENV: "production", ALLOW_INDEXING: "1" }),
    ).toBe(false);
  });

  it("blocks previews and local builds", () => {
    expect(
      allowIndexing({ VERCEL_ENV: "preview", ALLOW_INDEXING: "true" }),
    ).toBe(false);
    expect(allowIndexing({ ALLOW_INDEXING: "true" })).toBe(false);
  });
});
