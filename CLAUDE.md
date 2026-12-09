# CLAUDE.md

@AGENTS.md

## Design sync

The site's design lives in Figma, and Figma is the source of truth for the UI. Background,
audit and decisions: `docs/design-sync/` (`audit.md`, `figma-state.json` for node and variable IDs).

### Figma file

- **File:** [Design-1.1](https://www.figma.com/design/FfniG3sIMLyGUlQ6LCmUSc/Design-1.1), key `FfniG3sIMLyGUlQ6LCmUSc`
- **Plan:** Pro, so there's no branching. Before a large write, ask the user to save a named
  version (File → Save to version history); the tools can't save one.

| Page | Purpose |
| --- | --- |
| **Final** (`0:1`) | Ready designs. Implement only from here. |
| **Components** (`439:50`) | Library components. Don't edit from code. |
| **WIP** (`439:51`) | Work in progress and reference (old `Frame 1` and `Frame 3`). Guidance only. |
| **Proposed from code** (`439:52`) | Code-originated changes waiting for review. Empty when nothing is pending. |

### Frame → route map

| Figma frame | Route | Notes |
| --- | --- | --- |
| `Home` (`448:53`) on Final | `/` (`app/page.tsx`) | The work section will change. |
| `Work list states` (`448:278`) on Final | `/` work list | All-shown, no-results (`Work list empty`) and thumb-hover states. |

### Component map

Code Connect isn't available on the Pro plan. Property ↔ prop details live in
`docs/design-sync/component-map.md`; keep it and this table up to date.

| Figma component | Code |
| --- | --- |
| `headline-text-block` | `components/sections/HeadlineCopy.tsx` (via `ContentSection`) |
| `Work card` | `components/sections/WorkCard.tsx` (shadcn `Card`) |
| `Year range slider` | `components/sections/YearRangeSlider.tsx` (shadcn `Slider`) |
| `Work list empty` | `components/sections/WorkListEmpty.tsx` (shadcn `Empty`) |
| `Tooltip` | `components/ui/tooltip.tsx` (shadcn `Tooltip`, via `Slider`'s `thumbLabel`) |
| `Category filter`, `Category toggle` | `components/sections/CategoryFilter.tsx` (shadcn `ToggleGroup`) |
| `Footer` | `components/layout/footer.tsx` |
| `Theme toggle`, `Switch` | `components/providers/theme-toggle.tsx` (shadcn `Switch`) |
| library `button` | shadcn `Button` (load more in `WorkList.tsx`) |
| `Icon/*` | `lucide-react` icons of the same name |

### Principles

1. **Figma wins** when design and code disagree, unless the user decides otherwise for that item.
2. **Implement only ready designs** (the Final page). WIP frames are guidance, not specs.
3. **Code → Figma is a proposal.** Never edit Final frames or Components from code; put changes
   on "Proposed from code" for the user to review.
4. **Tokens flow Figma → code.** Figma variables (Color with Light/Dark modes, Spacing, Radius)
   and Inter text styles are the master copy.
5. **Reuse, don't recreate:** existing components and tokens in code; existing components and
   variables in Figma. No hard-coded values.
6. **Small batches:** one component or one screen per task. Commit before each sync round.
7. **New components start from shadcn/ui** (`pnpm dlx shadcn@latest add <name>`), restyled with
   tokens and `cva` variants. Keep Radix behavior and accessibility. Build from scratch only when
   shadcn has nothing suitable, and say why. Match Figma component and variant names.

### Tokens

- Generated from Figma variables into `app/tokens.css` (created in Phase 3), imported by
  `app/globals.css`. **Generated — do not hand-edit.** Change the Figma variable and regenerate.
- Figma variable names match the CSS variables: `color/background` → `var(--background)`.
  `spacing/N` is Tailwind's `N` step (`spacing/7` = `gap-7` = 28px).
- Font: **Inter** everywhere.
- Text styles are Tailwind utilities (`text-heading-section`, `text-body-copy`, `text-card-title`,
  `text-card-tagline`, `text-card-description`, `text-label`, `text-caption`). Each sets size,
  line height, tracking and weight, so don't add `font-*`, `leading-*` or `tracking-*` next to one.
  `pnpm tokens` also writes `lib/text-styles.generated.ts` so `cn` merges them correctly.

### Figma read limits

About 200 read calls a day. Use `get_metadata` to find nodes before `get_design_context` or
`get_screenshot`, never call `get_design_context` on a whole page, and save findings to
`docs/design-sync/` instead of re-fetching.

### Workflow A: Figma → code (normal)

Trigger: the user shares a frame link and says "implement this" or "sync this frame".

1. `get_metadata` to find the nodes, then `get_design_context` and `get_screenshot` on those nodes only.
2. Implement with mapped components and tokens only. A missing component starts from shadcn (principle 7).
3. Compare with the running app (`pnpm dev`, http://localhost:3000) and report remaining differences.
4. List small fixes made in code (breakpoints, overflow, hover states) under **Needs Figma sync**.

### Workflow B: code → Figma

Trigger: the user says "sync to Figma", or a task changed UI without a Figma source.

1. At the end of any such task, list the changes under **Needs Figma sync**.
2. When asked to sync:
   - **Small changes** (variant, token, field): build them with `use_figma` on "Proposed from code",
     using existing components and variables.
   - **New or heavily changed screens:** capture the running page onto "Proposed from code", then
     rebuild raw layers with real components where possible.
   - **Token changes:** propose the variable change; don't overwrite a variable without approval.
3. Never modify Final frames or Components directly. The user reviews and moves approved work.
