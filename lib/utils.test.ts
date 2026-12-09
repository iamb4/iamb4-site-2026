import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("keeps a Figma text style next to a text color", () => {
    expect(
      cn(
        "text-sm text-muted-foreground",
        "text-card-tagline text-card-foreground",
      ),
    ).toBe("text-card-tagline text-card-foreground");
  });

  it("lets a Figma text style replace size, line height and weight", () => {
    expect(cn("leading-none text-2xl font-semibold", "text-card-title")).toBe(
      "text-card-title",
    );
  });
});
