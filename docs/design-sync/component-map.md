# Component map: Figma ↔ code

Code Connect needs an Organization or Enterprise plan; this file is on Pro (checked
2026-12-07, `add_code_connect_map` refused). This file is the mapping instead. Keep it up to
date when a component, prop or Figma property changes.

All components live on the **Components** page (`439:50`) of file `FfniG3sIMLyGUlQ6LCmUSc`.

**Filters removed from the code for now.** The home work list shows every project, newest first,
five to start and three more per click. The sections below for `Year range slider`, `Category filter`, `Category toggle`
and `Work list empty` describe the old code, so it can be restored from git history. Their shadcn
primitives are still in `components/ui/`. The frames that used them are in an archive section on
WIP (`585:590`).

## Section components

### `headline-text-block` (`157:53`) → `HeadlineAndCopy` / `ContentSection`

Code: `components/sections/HeadlineCopy.tsx`, used through `components/sections/ContentSection.tsx`.

| Figma | Code |
| --- | --- |
| text property `headline` | `title` |
| text property `copy` | `text`, or rich `blocks` through `ContentBlocks` |
| heading style `Heading/Section` | `text-heading-section` |
| copy style `Body/Copy`, `color/muted-foreground` | `text-body-copy text-muted-foreground` |
| gap 20 (`spacing/5`) | `mb-5` on the heading |
| — | `as` (`h1`–`h6`): code only, for document outline |
| `padding-top` 64 (`spacing/16`) on sections after Welcome | `not-first:mt-16` on `ContentSection` |

On `Home` the about section is a plain `about` frame (`592:240`), not an instance: its copy has
a sub-headline (`Card/Title`, an `h3` in code) and three paragraphs, which the component's single
copy field can't hold. Content headings in `ContentBlocks` use `Card/Title`; paragraphs are 24px
apart (`mb-6`, `spacing/6`).

### `Home cards — Editorial` (`599:548`, frame on Final) → `ProjectCard`

Code: `components/sections/ProjectCard.tsx`, listed by `WorkList.tsx`. Replaces `Work card`
(`442:113`), which neither the `Home` frame nor the code uses any more. The side-by-side
layout starts at `lg` (1024px); below that, tablets included, cards stack as in `Home — mobile`.

| Figma layer | Code |
| --- | --- |
| `Image` (680 × 440) | `project.cover`, cropped with `cover.focus`; right on odd cards, left on even |
| `Title block` (`color/primary`, padding `spacing/6` and `spacing/11`, gap `spacing/3`) | `bg-primary px-11 py-6 gap-3 w-110`, 32px from the top of the card |
| `Role icons` (24px `Icon/*`, `Label` text) | `WorkCategories`: `project.categories`; the label shows on hover and focus, and never below `sm` (640px) |
| `Arrow` (`Icon/Arrow right`, 20px) | `ArrowRight`; on hover it moves 4px right and the card goes from `card-muted` to `card`; from `lg`, the title block also grows 12px toward the image and its text moves with it (500ms) |
| `Number` (`Caption`) | `number` (list position) · `formatYears(years)` |
| Title (`Display/Small`) | `project.project` |
| `Tagline` (`Card/Tagline`) | `project.role`, joined |
| `Summary` (`Card/Description`) | `project.summary` |

### `Project page — Editorial` (`599:650`, frame on Final) → `app/work/[slug]/page.tsx`

| Figma layer | Code |
| --- | --- |
| `Back link` | a link to `/#work` in `app/work/[slug]/page.tsx` |
| `Cover` (image 16:9 + `Title block`, `Display/Large`) | `ProjectCover` |
| `Overview` (`Card/Title` heading, `Body/Copy` lead, `Card/Description` text) | `ProjectOverview`: `summary` as the lead, the Markdown body below |
| `Details` (Client, Role, Year, With) | `ProjectDetails`; empty ones are left out. Code also has Tools, on its own row (not in Figma yet) |
| `Spread 01.` / `Spread 02.` (608 × 456 + note, `Display/Medium` number) | `ImageSequence`, row kind `spread`: an image with a `note` |
| `Pair` (2 × 494 × 659) | row kind `pair`: two tall images in a row |
| `Full width` (+ `Caption`) | row kind `full`: wide images, shown uncropped (see below) |
| `More work` (tiles 251, gap `spacing/1`, label 2/3 wide, growing when a title wraps, `color/primary`) | `MoreWorkGrid`: the newest other projects (`pickMoreWork`); no filter text or "Change filters" link for now |
| `More work — no other matches` (`525:425`, archived on WIP) | not in code for now (filters removed) |

Row kinds come from each image's shape (`lib/project-layout.ts`); an image's `layout` field
overrides it. Differences from Figma, pending a Figma update:

- Full-width and leftover tall images are shown uncropped at their own aspect ratio, and never
  wider than their pixel width; Figma shows a 16:9 placeholder.
- A tall image without a partner sits alone, centred at the pair width (`single`); no Figma frame.
- Below `md`, the cover, cards, spreads and details stack; no mobile frames yet.

### `Link preview — Home` (`603:257`) and `Link preview — Project` (`603:265`), frames on Final → `opengraph-image.tsx`

Code: `app/opengraph-image.tsx` and `app/work/[slug]/opengraph-image.tsx`, with colors, fonts and
the cover crop from `lib/preview-image.ts`. Colors are the light theme's. The text sizes are set
for a 1200 × 630 image and have no text styles.

| Figma layer | Code |
| --- | --- |
| `Logo`, `Name`, `Role` | `public/b4-logo.svg`, `SITE_NAME`, a fixed line |
| `Cover` | `project.cover`, cropped with `cover.focus` |
| `Title block` (`color/primary`, 720 wide) | `SITE_NAME`, `project.project`, `formatYears(years)` · `role` |

### `Year range slider` (`442:104`) → `YearRangeSlider`

Code: `components/sections/YearRangeSlider.tsx` (shadcn `Slider`). Years run oldest on the left to newest on the right.

| Figma property | Code prop |
| --- | --- |
| `Start year` (left label) | `value[0]` |
| `End year` (right label) | `value[1]` |
| — | `min`, `max`, `onValueChange`: behavior, code only |
| `Tooltip` (`469:234`) on a thumb, shown in `Work list states` → `Thumb hover` | `thumbLabel` on `Slider`: the thumb's year on hover or keyboard focus |

`Track` is `color/slider-track` (`bg-slider-track` in `components/ui/slider.tsx`); `Range` and thumbs are `color/primary`. `Range` and both thumbs sit in a `Selection` frame (Scale constraint) with the thumbs pinned to its ends, so instances resize to any width.

Replaces `Timeline`, now deleted.

### `Tooltip` (`469:234`) → shadcn `Tooltip`

Code: `components/ui/tooltip.tsx`. Text property `Year`. Fill `color/foreground`, text `color/background`, Caption style, padding `spacing/3` × 6px, radius 6px (no variable for 6px yet).

### `Category filter` (`441:63`) and `Category toggle` (`441:62`) → `CategoryFilter`

Code: `components/sections/CategoryFilter.tsx` (shadcn `ToggleGroup` / `ToggleGroupItem`).

| Figma | Code |
| --- | --- |
| `Category toggle` `State=On` / `Off` | item in / not in `value` (`data-state="on"`) |
| `Category toggle` `Label` | `categoryLabels[category]` |
| `Category toggle` `Icon` | `categoryIcons[category]` |
| `Category filter` (four toggles) | `categories={ALL_WORK_CATEGORIES}` |
| `State=On`: fill and border `color/primary`, label and icon `color/primary-foreground` | `data-[state=on]:bg-primary …` |
| `State=Off`: no fill, border `color/foreground` at 20%, label and icon `color/muted-foreground` | `border-foreground/20 text-muted-foreground` |

Swapping the `Icon` keeps the icon component's own `color/foreground` stroke, so a toggle whose
icon was swapped needs its icon strokes overridden to the state's color (done on Final).

### `Footer` (`441:128`) → `Footer`

Code: `components/layout/footer.tsx`. `Copyright` text property → the `<p>`; the year is
`new Date().getFullYear()` in code.

### `Theme toggle` (`441:127`) and `Switch` (`441:108`) → `ThemeToggle`, shadcn `Switch`

Code: `components/providers/theme-toggle.tsx`, `components/ui/switch.tsx`.

| Figma | Code |
| --- | --- |
| `Theme toggle` `Theme=Light` / `Dark` | `resolvedTheme` (`Sun` / `Moon` icon) |
| `Switch` `Checked=False` / `True` | `checked` |

## Primitives

| Figma | Code |
| --- | --- |
| library `button` (round, 40px, plus icon) | shadcn `Button` `variant="outline" size="icon"` in `WorkList.tsx` (load more) |
| `Icon/*` (`440:58`…`440:95`, `592:191`) | `lucide-react`: `Paintbrush`, `Code2`, `Fingerprint`, `Shirt`, `Sun`, `Moon`, `Plus`, `ArrowRight` |
| logo frame `Frame 4` (`161:92`, on Final) | `public/b4-logo.svg` via `next/image` in `app/page.tsx` |

### `Work list empty` (`473:231`) → `WorkListEmpty`

Code: `components/sections/WorkListEmpty.tsx` (shadcn `Empty`, restyled left-aligned). Shown by
`WorkList.tsx` in place of the cards when no work matches; load more and the counter are hidden.

| Figma | Code |
| --- | --- |
| fill `color/card`, padding `spacing/11`, gap `spacing/3` | `bg-card p-11 gap-3` |
| `Title` (Card/Title, `color/card-foreground`) | `EmptyTitle` with `text-card-title text-card-foreground` |
| `Description` (Card/Description, `color/muted-foreground`) | `EmptyDescription` with `text-card-description` |
| library `button`, `type=outline`, label "Reset filters" | `Button variant="outline"` with `bg-card`, `onReset` |
| button overrides: fill `color/card`, stroke `color/input`, label `color/foreground` | Light: `bg-card`, `border-input`. Dark: shadcn outline's `dark:bg-input/30` (no exact Figma variable; `color/card` is the closest) |
| — | `onReset`: restores the default year range (last 5 years) and all categories |

### Library `button` instances (load more, Reset filters)

The library `button` is a remote component with hard-coded colors, so each instance binds its
overrides to local variables to follow Light/Dark: fill `color/card`, stroke `color/input`, and
label or icon `color/foreground`. Do the same for any new instance.
