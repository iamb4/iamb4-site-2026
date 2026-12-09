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

### `Work card` (`442:113`) → `WorkCard`

Code: `components/sections/WorkCard.tsx` (shadcn `Card`). Replaces `portfolio-item-1`, now deleted.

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

Code: `components/sections/YearRangeSlider.tsx` (shadcn `Slider`). Years run oldest on the left to newest on the right.

| Figma property | Code prop |
| --- | --- |
| `Start year` (left label) | `value[0]` |
| `End year` (right label) | `value[1]` |
| — | `min`, `max`, `onValueChange`: behavior, code only |
| `Tooltip` (`469:234`) on a thumb, shown in `Work list states` → `Thumb hover` | `thumbLabel` on `Slider`: the thumb's year on hover or keyboard focus |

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
