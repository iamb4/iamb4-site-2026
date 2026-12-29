# Tokens: Figma → code

Figma variables and text styles are the master copy. The pipeline:

1. Export Figma's local variables and text styles to `docs/design-sync/figma-tokens.json`
   (Claude does this with a read-only `use_figma` script).
2. Run `pnpm tokens` (`scripts/generate-tokens.mjs`) to write `app/tokens.css`.
3. `app/globals.css` imports `app/tokens.css`. **Don't hand-edit `app/tokens.css`.**

The generator fails if a Spacing or Radius variable doesn't match Tailwind's built-in scale,
so new values can't silently go missing.

## Colors (Figma `Color` collection → shadcn CSS variables)

`Light` mode → `:root`, `Dark` mode → `.dark`.

| Figma variable | CSS variable | Light | Dark | Source of the value |
| --- | --- | --- | --- | --- |
| `color/background` | `--background` | `#f0f0f0` | `#030712` | design / code |
| `color/foreground` | `--foreground` | `#000000` | `#f9fafb` | design / code |
| `color/card` | `--card` | `#ffffff` | `#101828` | design / code |
| `color/card-foreground` | `--card-foreground` | `#000000` | `#f9fafb` | design / code |
| `color/popover` | `--popover` | `#ffffff` | `#101828` | code |
| `color/popover-foreground` | `--popover-foreground` | `#000000` | `#f9fafb` | code |
| `color/primary` | `--primary` | `#101828` | `#e5e7eb` | code (no design source) |
| `color/primary-foreground` | `--primary-foreground` | `#f9fafb` | `#101828` | code (no design source) |
| `color/secondary` | `--secondary` | `#f3f4f6` | `#1e2939` | code (no design source) |
| `color/secondary-foreground` | `--secondary-foreground` | `#101828` | `#f9fafb` | code (no design source) |
| `color/muted` | `--muted` | `#f3f4f6` | `#1e2939` | code (no design source) |
| `color/muted-foreground` | `--muted-foreground` | `rgb(0 0 0 / 80%)` | `#99a1af` | design (body copy) / code |
| `color/accent` | `--accent` | `#f3f4f6` | `#1e2939` | code (no design source) |
| `color/accent-foreground` | `--accent-foreground` | `#101828` | `#f9fafb` | code (no design source) |
| `color/destructive` | `--destructive` | `#c10007` | `#ff6467` | contrast fix (4.5:1 text) / code |
| `color/border` | `--border` | `#ebe6e7` | `rgb(255 255 255 / 10%)` | design (button border) / code |
| `color/input` | `--input` | `#808896` | `rgb(255 255 255 / 35%)` | contrast fix (3:1 borders) |
| `color/ring` | `--ring` | `#6a7282` | `#6a7282` | contrast fix (3:1 focus ring) / code |
| `color/card-muted` | `--card-muted` | `#f8f8f8` | `#0a101d` | design (home work cards) |
| `color/slider-track` | `--slider-track` | `rgb(0 0 0 / 20%)` | `rgb(249 250 251 / 20%)` | code (year slider track; foreground at 20%) |

### shadcn variables with no Figma source

Still hand-written in `app/globals.css`: `--radius`, `--chart-1`…`--chart-5`, `--sidebar*`.
None are used by the site today.

## Text styles → Tailwind `text-*` utilities

Each style sets size, line height, letter spacing and weight. Font: Inter (`--font-sans`).

| Figma text style | Utility | Size / line height | Tracking | Weight |
| --- | --- | --- | --- | --- |
| `Heading/Section` | `text-heading-section` | 48 / 60 | −0.528px | 700 |
| `Body/Copy` | `text-body-copy` | 20 / 32 | −0.34px | 500 |
| `Card/Title` | `text-card-title` | 24 / 30 | −0.408px | 700 |
| `Card/Tagline` | `text-card-tagline` | 14 / 22 | −0.238px | 400 |
| `Card/Description` | `text-card-description` | 14 / 22 | −0.084px | 400 |
| `Label` | `text-label` | 14 / 22 | −0.238px | 500 |
| `Caption` | `text-caption` | 14 / 20 | 0 | 400 |

## Spacing and radius

These map onto Tailwind's built-in scale, so they generate no CSS.

| Figma variable | Tailwind | px |
| --- | --- | --- |
| `spacing/2` | `*-2` | 8 |
| `spacing/3` | `*-3` | 12 |
| `spacing/4` | `*-4` | 16 |
| `spacing/5` | `*-5` | 20 |
| `spacing/6` | `*-6` | 24 |
| `spacing/7` | `*-7` | 28 |
| `spacing/8` | `*-8` | 32 |
| `spacing/9` | `*-9` | 36 |
| `spacing/11` | `*-11` | 44 |
| `spacing/16` | `*-16` | 64 |
| `spacing/22` | `*-22` | 88 |
| `radius/none` | `rounded-none` | 0 |
| `radius/full` | `rounded-full` | pill |
