# Component map: Figma ↔ code

Code Connect needs an Organization or Enterprise plan; this file is on Pro (checked
2026-12-07, `add_code_connect_map` refused). This file is the mapping instead. Keep it up to
date when a component, prop or Figma property changes.

All components live on the **Components** page (`439:50`) of file `FfniG3sIMLyGUlQ6LCmUSc`.

## Section components

### `headline-text-block` (`157:53`) → `HeadlineAndCopy` / `ContentSection`

Code: `components/sections/HeadlineCopy.tsx`, used through `components/sections/ContentSection.tsx`.

| Figma | Code |
| --- | --- |
| text property `headline` | `title` |
| text property `copy` | `text`, or rich `blocks` through `ContentBlocks` |
| heading style `Heading/Section` | `text-heading-section` |
| copy style `Body/Copy`, `color/muted-foreground` | `text-body-copy text-muted-foreground` |
| gap 28 (`spacing/7`) | `mb-7` on the heading |
| — | `as` (`h1`–`h6`): code only, for document outline |

### `portfolio-item-1` (`161:121`) and `Work card` (`442:113`) → `WorkCard`

Code: `components/sections/WorkCard.tsx` (shadcn `Card`). `Work card` is the current design;
`portfolio-item-1` is the original it was built from.

| Figma property (`Work card`) | Code prop |
| --- | --- |
| `Tagline` (text) | `tagline` |
| `Title` (text) | `title` |
| `Description` (text) | `description` |
| `Years` (text) | `years`, formatted by `formatYears` (`lib/work.ts`) |
| `Icon 1`–`Icon 4` (instance swap) + `Show icon 2`–`4` | `categories`: one icon per category, in order |

Icon per category: `design` → `Icon/Paintbrush`, `development` → `Icon/Code`,
`identity` → `Icon/Fingerprint`, `apparel` → `Icon/Shirt`.

### `Year range slider` (`442:104`) → `YearRangeSlider`

Code: `components/sections/YearRangeSlider.tsx` (shadcn `Slider`). Years run oldest on the left to newest on the right; Figma still has them the other way (needs Figma sync).

| Figma property | Code prop |
| --- | --- |
| `Start year` (left label in code, right in Figma) | `value[0]` |
| `End year` (right label in code, left in Figma) | `value[1]` |
| — | `min`, `max`, `onValueChange`: behavior, code only |
| — | Thumb tooltip with the year on hover or keyboard focus (shadcn `Tooltip` via `Slider`'s `thumbLabel`): code only, needs Figma sync |

Replaces `Timeline` (`377:55`), which is still on the Components page and in `page` on Final.

### `Category filter` (`441:63`) and `Category toggle` (`441:62`) → `CategoryFilter`

Code: `components/sections/CategoryFilter.tsx` (shadcn `ToggleGroup` / `ToggleGroupItem`).

| Figma | Code |
| --- | --- |
| `Category toggle` `State=On` / `Off` | item in / not in `value` (`data-state="on"`) |
| `Category toggle` `Label` | `categoryLabels[category]` |
| `Category toggle` `Icon` | `categoryIcons[category]` |
| `Category filter` (four toggles) | `categories={ALL_WORK_CATEGORIES}` |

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
| `Icon/*` (`440:58`…`440:95`) | `lucide-react`: `Paintbrush`, `Code2`, `Fingerprint`, `Shirt`, `Sun`, `Moon`, `Plus` |
| logo frame `Frame 4` (`161:92`, on Final) | `public/b4-logo.svg` via `next/image` in `app/page.tsx` |
