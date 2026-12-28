// Generates app/tokens.css from the Figma variable export in
// docs/design-sync/figma-tokens.json. Run with `pnpm tokens`.
//
// Colors become shadcn CSS variables (:root = Light mode, .dark = Dark mode).
// Text styles become Tailwind `--text-*` theme tokens (e.g. `text-heading-section`).
// Spacing and radius variables must match Tailwind's built-in scale; the script
// fails if one doesn't, so a new Figma value can't silently go missing.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = "docs/design-sync/figma-tokens.json";
const target = "app/tokens.css";
const data = JSON.parse(readFileSync(join(root, source), "utf8"));

const collection = (name) => {
  const c = data.collections.find((c) => c.name === name);
  if (!c) throw new Error(`Missing "${name}" collection in ${source}`);
  return c;
};

const cssVarName = (v) => {
  const match = /^var\((--[\w-]+)\)$/.exec(v.web ?? "");
  if (!match)
    throw new Error(
      `${v.name}: WEB code syntax must be var(--name), got ${v.web}`,
    );
  return match[1];
};

const channel = (x) => Math.round(x * 255);
const hex = (x) => channel(x).toString(16).padStart(2, "0");
const color = ({ r, g, b, a }) =>
  a === 1
    ? `#${hex(r)}${hex(g)}${hex(b)}`
    : `rgb(${channel(r)} ${channel(g)} ${channel(b)} / ${+(a * 100).toFixed(1)}%)`;

const colors = collection("Color");
const modeBlock = (selector, mode) =>
  [
    `${selector} {`,
    ...colors.variables.map(
      (v) => `  ${cssVarName(v)}: ${color(v.values[mode])};`,
    ),
    "}",
  ].join("\n");

for (const v of collection("Spacing").variables) {
  const step = Number(v.name.split("/")[1]);
  if (v.values.Value !== step * 4) {
    throw new Error(
      `${v.name} is ${v.values.Value}px, not Tailwind step ${step} (${step * 4}px)`,
    );
  }
}
const tailwindRadius = { "radius/none": 0, "radius/full": 9999 };
for (const v of collection("Radius").variables) {
  if (tailwindRadius[v.name] !== v.values.Value) {
    throw new Error(
      `${v.name} (${v.values.Value}) has no Tailwind equivalent; add it to the generator`,
    );
  }
}

const weights = { Regular: 400, Medium: 500, "Semi Bold": 600, Bold: 700 };
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const textTokens = data.textStyles.flatMap((s) => {
  if (s.family !== "Inter")
    throw new Error(`${s.name}: expected Inter, got ${s.family}`);
  const weight = weights[s.style];
  if (!weight) throw new Error(`${s.name}: unknown weight "${s.style}"`);
  const t = `--text-${slug(s.name)}`;
  return [
    `  ${t}: ${s.size / 16}rem;`,
    // Relative to the font size, so lines still fit when text is enlarged.
    `  ${t}--line-height: calc(${s.lineHeight} / ${s.size});`,
    `  ${t}--letter-spacing: ${+s.letterSpacing.toFixed(3)}px;`,
    `  ${t}--font-weight: ${weight};`,
  ];
});

const css = `/*
 * GENERATED FILE: do not hand-edit.
 * Source: Figma variables and text styles, exported to ${source}.
 * Change the value in Figma, re-export, then run \`pnpm tokens\`.
 */

${modeBlock(":root", "Light")}

${modeBlock(".dark", "Dark")}

@theme {
${textTokens.join("\n")}
}
`;

writeFileSync(join(root, target), css);
console.log(
  `Wrote ${target}: ${colors.variables.length} colors x 2 modes, ${data.textStyles.length} text styles`,
);

// The text-style names, so `cn` treats `text-card-title` etc. as font sizes
// rather than colors when merging classes (see lib/utils.ts).
const textStylesTarget = "lib/text-styles.generated.ts";
const names = data.textStyles.map((s) => `  "${slug(s.name)}",`).join("\n");
writeFileSync(
  join(root, textStylesTarget),
  `// GENERATED FILE: do not hand-edit. Run \`pnpm tokens\` (scripts/generate-tokens.mjs).
// Tailwind \`text-*\` utilities generated from the Figma text styles.
export const TEXT_STYLES = [
${names}
];
`,
);
console.log(`Wrote ${textStylesTarget}`);
