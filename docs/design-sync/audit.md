# Design sync audit — Phase 1

_Read-only audit, 2026-12-04. Nothing in Figma or code was changed._

- **Figma file:** `FfniG3sIMLyGUlQ6LCmUSc` (Design-1.1), Pro plan, Full seat
- **Code:** Next.js 16.5.0, App Router, React 19.3, Tailwind CSS v4, shadcn/ui (new-york)
- **Comparison method:** Figma values come from `get_metadata` / `get_design_context` /
  `get_variable_defs` / `get_screenshot`. Code values come from reading the source;
  the running app has **not** been screenshotted yet (that happens per route in Phase 6).

---

## 1. Codebase

| Area | Finding |
| --- | --- |
| Framework | Next.js 16.5.0, **App Router** (`app/`). React 19.3, TypeScript 7. |
| Routes | **One route: `/`** (`app/page.tsx`). No other pages, no API routes. |
| Layout | `app/layout.tsx`: Geist + Geist Mono via `next/font`, `next-themes` provider (light/dark/system), `max-w-6xl px-4` container, `Footer`. |
| Styling | Tailwind v4 (`@tailwindcss/postcss`), no `tailwind.config` — theme is in CSS. |
| Tokens | `app/globals.css`: shadcn CSS variables (`:root` + `.dark`) mapped through `@theme inline`. Stock shadcn **gray** palette, except `--background` hand-set to `#f0f0f0` in light mode. `--radius: 0.625rem`. |
| Variants | `cva` inside shadcn components; section components use plain `className`. Class merging via the `cn` package (`lib/utils.ts`). |
| Lint/test | Biome, Vitest (`lib/work.test.ts`), Playwright (`e2e/home.spec.ts` — selects by role, `data-slot="card-title"`, and the `N / M` counter text). |
| Content | Static TS data in `data/` (`welcome`, `work`, `about`, `contact`); rich-text blocks typed in `types/content.ts`. |

### shadcn/ui status

Set up (`components.json`, style `new-york`, base color `gray`, CSS variables on, lucide icons).
All installed components were synced with upstream in commit `2238dad`; customization happens
at the call site through `className`, not by editing `components/ui/`.

| Component | Used by | Notes |
| --- | --- | --- |
| `button` | `WorkList` (load more) | call site overrides size to 56px, round, `bg-card` |
| `card` | `WorkCard` | call site: `rounded-none shadow-none h-95` |
| `separator` | `WorkCard`, `field` | |
| `slider` | `YearRangeSlider` | `dir="rtl"`, two thumbs |
| `toggle-group`, `toggle` | `CategoryFilter` | outline, pill-shaped |
| `switch`, `label` | `ThemeToggle` | |
| `field` | — | **unused** |
| `skeleton` | — | **unused** |

### Custom components

| Component | Built on | Replace with shadcn? |
| --- | --- | --- |
| `sections/HeadlineCopy` (`HeadlineAndCopy`) | plain markup | No shadcn equivalent (typography). Keep. |
| `sections/ContentSection` | `HeadlineAndCopy` + `ContentBlocks` | Keep. |
| `sections/ContentBlocks` | plain markup | Keep. |
| `sections/WorkCard` | shadcn `Card`, `Separator` | Already on shadcn. |
| `sections/WorkList` | shadcn `Button` | Already on shadcn. |
| `sections/YearRangeSlider` | shadcn `Slider` | Already on shadcn. |
| `sections/CategoryFilter` | shadcn `ToggleGroup` | Already on shadcn. |
| `layout/Footer`, `providers/ThemeToggle` | shadcn `Switch`, `Label` | Already on shadcn. |

**No custom component needs replacing.** Everything interactive is already built on shadcn.

---

## 2. Figma file

### Pages

There is **one page, `Page 1` (`0:1`)**. There is no separate components page, final page or WIP page.

| Node | Name | What it looks like |
| --- | --- | --- |
| `157:9` | `page` (1440 × 2378) | **The current home page design.** Built from component instances. The only candidate for "final". |
| `112:3` | `Frame 1` (1440 × 2400) | Older home page draft. Loose layers, and leftover text from Figma's prototype tutorial. Looks obsolete. |
| `161:73` | `copy-column` (off-canvas, y = −912) | Loose copy of two headline blocks. Scratch. |
| `161:68` | `Frame 3` (off-canvas) | Older logo frame with a "B4" text layer. Scratch. |
| `157:53` | `headline-text-block` (symbol) | Local component, sits loose on the canvas. |
| `161:121` | `portfolio-item-1` (symbol) | Local component, sits loose on the canvas. |
| `377:55` | `Timeline` (symbol) | Local component, defined **inside** `page` rather than on its own. |
| `157:49` | `Rectangle 7` (1200 × 1000, inside `page`, at x = 1384) | **Unclear.** Sits off the right edge of the 1440 frame. Possibly a placeholder for a detail/overlay view. |
| `189:343` | `button` (inside `page`, at x = 2648) | **Unclear.** A second button parked outside the frame. |

Whether anything is marked **Ready for dev** can't be seen through the metadata tools, so
it's **unconfirmed**.

### Variables and styles

- **One variable: `white` = `#FFFFFF`** (used for card and button fills).
- **No text styles, effect styles, spacing, radius or color variables, and no modes** (no dark mode).
- Every other value is hard-coded on layers (see the token table).

### Libraries subscribed

Eight community libraries: Material 3 Design Kit, Simple Design System, and six Apple UI kits
(iOS/iPadOS 26 and 27, macOS 26 and 27, watchOS 26, visionOS 26). The `button` and `icon/plus`
instances come from a library, not from local components (I haven't confirmed which one; it looks like Simple Design System).
The Apple kits can't be used without accepting Apple's EULA in Figma.

### Local components

| Component | Properties | Structure |
| --- | --- | --- |
| `headline-text-block` | text props `headline`, `copy` | auto layout, column, gap 28 |
| `portfolio-item-1` | none (text is fixed) | auto layout, column, gap 110, padding 44/480/38/44 |
| `Timeline` | none | absolute layers: gradient bar, red marker, year label |

---

## 3. Token comparison

Figma has almost no variables, so this compares the **values Figma actually uses** with the closest code token.

| Role | Figma value (variable?) | Code value | Status |
| --- | --- | --- | --- |
| Page background | ≈ `#F0F0F0` from the screenshot (hard-coded) | `--background: #f0f0f0` | **matches visually**, unverified exact value; no variable on the Figma side |
| Card / button fill | `white` `#FFFFFF` (**variable**) | `--card: oklch(1 0 0)` | matches |
| Heading text | `#000000` (hard-coded) | `--foreground: oklch(0.13 0.028 261.692)` (blue-tinted near-black) | **differs** |
| Body copy | `rgba(0,0,0,0.8)` (hard-coded) | `--muted-foreground: oklch(0.551 0.027 264.364)` (mid gray) | **differs**: Figma copy is much darker |
| Card text | `#000` / `rgba(0,0,0,0.8)` | `--card-foreground` / `--muted-foreground` | **differs** |
| Button border | `#EBE6E7` (hard-coded, warm gray) | `--border: oklch(0.928 0.006 264.531)` (cool gray) | **differs** (close) |
| Card divider | light gray line (from library SVG) | `--border` via `Separator` | probably close; not measured |
| Timeline bar | gradient `#4E4E4E → #BABABA` | none | **missing in code** |
| Timeline marker | red triangle | none | **missing in code** |
| Card border / shadow | none | shadcn `Card` has `border` (shadow removed at call site) | **differs**: code has a 1px border |
| Radius: card | 0 | `rounded-none` at call site | matches |
| Radius: button | 96 (pill) | `rounded-full` at call site | matches |
| Font: headings | **Inter** Bold | **Geist** (bold) | **differs** |
| Font: body copy | **Montserrat** Medium | Geist | **differs** |
| Font: card text | Inter | Geist | **differs** |
| Section heading | 48 / 60, tracking −0.528px (≈ −1.1%) | `text-6xl` = 60px, `tracking-tight` | **differs** (60 vs 48) |
| Section copy | 20 / 34, tracking −0.34px | `text-2xl` = 24px, `leading-relaxed` | **differs** (24 vs 20) |
| Card tagline | Inter 14 / 22 | `CardDescription` `text-sm` (14) | size matches, font/color differ |
| Card title | Inter Bold 24 / 22 | `text-3xl` = 30px, semibold | **differs** |
| Card description | Inter 14 / 22, 80% black | base 16px, `leading-relaxed`, muted | **differs** |
| Counter text | Montserrat Medium 14 / 22, black | `text-sm`, muted | font/color differ |
| Heading → copy gap | 28 | `mb-8` = 32 | **differs** |
| Section → section gap | 44 | `mb-20` = 80 | **differs** |
| Card → card gap | 36 | `gap-4` = 16 | **differs** |
| Logo column → content gap | 64 | `gap-16` = 64 | matches |
| Page top padding | 88 | `py-22` = 88 | matches |
| Content column width | 1016 (frame 1440, logo at x = 120) | `max-w-6xl` (1152) − 16px padding − 120 logo − 64 gap ≈ 952 | **differs** slightly |
| Dark mode | none | full `.dark` set | **code only** |
| `--primary`, `--secondary`, `--accent`, `--destructive`, `--ring`, `--chart-*`, `--sidebar-*` | none | stock shadcn | **code only** (mostly unused on this page) |

---

## 4. Component map

| Figma component | Code component | Status | Differences |
| --- | --- | --- | --- |
| `headline-text-block` (`157:53`) | `HeadlineAndCopy` / `ContentSection` | **differs** | Font family, heading size 48 vs 60, copy 20 vs 24, copy color, gaps (28/44 vs 32/80). Figma has one `copy` text prop; code renders rich blocks (paragraphs, lists, subheadings) through `ContentBlocks`. |
| `portfolio-item-1` (`161:121`) | `WorkCard` (shadcn `Card`) | **differs** | Code has a border; title 30 vs 24; icons 20 vs 24; separator full width vs 182px; padding is shadcn defaults (24) vs 44/38; the 110px gap between header and body is missing; **years shown in code (`CardAction`) but not in Figma**; description width 576 vs 500. The Figma component has no properties, so tagline, name, description and icons are all fixed. The two category icons are **one flattened image** (`lucide/paintbrush-vertical`, 60 × 24), not separate icon instances. |
| `Timeline` (`377:55`) | `YearRangeSlider` (shadcn `Slider`) | **differs (unclear intent)** | Figma shows a gradient bar with one marker and one year ("2025"). Code is a two-thumb range slider with start and end labels. **Decide:** is Timeline the new design for the year filter, or something else? |
| `button` (library instance, `189:359`) | shadcn `Button` (`outline`, `icon`) | **differs** | 40px (12 padding + 16 icon) vs 56px (`size-14`) with a 20px icon; border color differs. |
| `icon/plus` (library) | lucide `Plus` | matches (icon); size differs (16 vs 20) |
| Logo frame `Frame 4` (`161:92`) | `public/b4-logo.svg` via `next/image` | **matches** | Same 120 × 120 black square with the "B4" mark. In Figma it's a frame plus a vector, not a component. |
| — | `CategoryFilter` (shadcn `ToggleGroup`) | **code only** | Four category pills (Design, Engineering, Identity, Apparel). |
| — | `Footer` + `ThemeToggle` (shadcn `Switch`, `Label`) | **code only** | Copyright line and light/dark switch. |
| — | `ContentBlocks` | **code only** | Lists and subheadings inside sections. |

---

## 5. Screen map

| Figma frame | Route | Visible differences |
| --- | --- | --- |
| `page` (`157:9`) | `/` | Fonts (Inter/Montserrat vs Geist); heading and copy sizes and colors; section spacing; Timeline vs two-thumb slider; **category filter missing in Figma**; card styling (border, padding, title size, years); card gap; button size; **footer and theme toggle missing in Figma**; the counter shows filtered totals in code (Figma shows a static "3 / 7"). |
| `Frame 1` (`112:3`) | — | Old draft, maps to `/` but appears superseded by `157:9`. |
| `Rectangle 7` (`157:49`) | — | No route. Possibly a planned project detail view? |

---

## 6. Code-only items (no design)

- **Category filter** (four toggles) and its selected/unselected states.
- **Year range slider** behavior: two thumbs, RTL direction, start/end labels, keyboard focus.
- **Years on each card** (`2019–2023`).
- **Load-more button disabled state** (when everything is shown).
- **Empty filter result** (`0 / 0`, no cards).
- **Footer** and **theme toggle**.
- **Dark mode** for every element.
- **Rich content blocks**: bullet lists and h3-style subheadings inside sections.
- **Responsive layouts**: Figma has only a 1440 frame; the code has no explicit breakpoints either, and the two-column layout will crowd on mobile.
- **Hover and focus states** (shadcn defaults) for the button, toggles, slider and switch.

---

## 7. File health — cleanup before Figma can be the source of truth

1. **Mark what's final.** Add Ready for dev status to `page` (`157:9`), or split into pages (e.g. `Final`, `WIP`, `Components`, `Proposed from code`).
2. **Archive or delete old frames:** `Frame 1` (`112:3`), the off-canvas `copy-column` (`161:73`) and `Frame 3` (`161:68`).
3. **Explain or move** `Rectangle 7` (`157:49`) and the parked `button` (`189:343`).
4. **Create variables:** colors (background, foreground, copy, border, card), spacing (28, 36, 44, 64, 88), radius, and ideally light/dark modes. Today only `white` exists.
5. **Create text styles:** heading (Inter Bold 48/60), body (Montserrat Medium 20/34), card title, card tagline/description, small label.
6. **Give components properties:** `portfolio-item-1` needs text props (tagline, name, description), a years slot if wanted, and swappable category icons instead of one flattened image.
7. **Move component definitions** (`headline-text-block`, `portfolio-item-1`, `Timeline`) to a components page; `Timeline` currently lives inside the screen.
8. **Decide on fonts:** Inter + Montserrat in Figma vs Geist in code. One side has to change.
9. **Trim libraries:** eight community kits are subscribed; probably only one (for `button` / `icon/plus`) is used.
10. **Design the code-only items** in section 6, or accept them as code-owned.

---

## 8. Effort estimate

| Phase | Estimate | Notes |
| --- | --- | --- |
| 2: Rules and CLAUDE.md | small (≈ 1 hr) | `create_design_system_rules` isn't available, so the rules get written by hand from this audit. Plus creating the "Proposed from code" page. |
| 3: Tokens | **medium–large** (half a day+) | Most of the work is on the Figma side: there's only one variable today. Variables and text styles need creating before anything can be generated. Code side: map to shadcn variables, swap fonts, decide on dark mode. |
| 4: Code Connect | small–medium | Only ~4 Figma components exist to map (`headline-text-block`, `portfolio-item-1`, `Timeline`, `button`), not 10–20. Pro plan support is still unconfirmed. |
| 5: Core components | medium | Four components, one batch. Timeline vs slider needs a decision first. |
| 6: Screens | small–medium | One route (`/`). Mostly follows automatically from phases 3 and 5. |
| 7: Workflows | small | Documentation only. |

---

## Decisions (2026-12-07)

| # | Question | Decision |
| --- | --- | --- |
| 1 | Ready design | `page` (`157:9`) is the ready design. The work section will change later. `Frame 1` is reference only, not to be implemented. |
| 2 | Fonts | **Open.** Montserrat Medium is used on the `copy` text in `headline-text-block` (`157:51`), the year label in `Timeline` (`377:61`) and the counter `3 / 7` (`190:371`). Everything else is Inter. |
| 3 | Timeline vs slider | Code is further along. Build the component in Figma from the code (two-thumb range slider), then iterate there. |
| 4 | Category filter, footer, theme toggle, card years | Move into Figma (built from code, as proposals) so they can be designed there. |
| 5 | Dark mode | Keep. Figma variables need light and dark modes. |
| 6 | `Rectangle 7`, parked button | Removed from `157:9` (confirmed 2026-12-07). |
| 7 | Card border | Remove it in code (Figma wins). |

## Original questions

1. **Is `page` (`157:9`) the "ready" design?** Can `Frame 1` and the off-canvas scratch layers be archived?
2. **Fonts:** switch the code to Inter + Montserrat (Figma wins), or update Figma to Geist?
3. **Timeline vs year slider:** is Timeline the intended design for the year filter (one year? a range?), or a separate element?
4. **Category filter, footer, theme toggle, years on cards:** keep them as code-owned and propose them to Figma, or remove them?
5. **Dark mode:** keep it in code (and add a dark mode to Figma variables), or drop it?
6. **`Rectangle 7` and the parked button:** what are they for?
7. **Card border:** Figma has none, code has 1px. Figma wins by default; confirm.
