# CLAUDE.md

@AGENTS.md

## Commands

- `pnpm check`: lint, typecheck and unit tests. Run it before saying a change is done.
- `pnpm test:e2e`: Playwright against a production build (slow; CI runs it on every PR).
- `pnpm images <slug> <file…>`: convert images to WebP in `public/work/<slug>/` and print an
  `images:` stub. Write real alt text for each one.
- `pnpm tokens`: regenerate `app/tokens.css` from Figma variables.
- `pnpm screenshots <pr> <before|after> <base-url> <path…> [--full]`: capture pages at 390px and
  1440px, push them to the `iamb4/pr-screenshots` repo and print Markdown for the PR (see `/open-pr`).

Work on a branch from `main` and open a PR; never merge it yourself.

## Agent setup

Shared in `.claude/` (personal overrides go in `.claude/settings.local.json`):

- **Hooks:** files are formatted with Biome after each edit; when the tree has changes,
  `pnpm check` runs before the agent finishes, and failures go back to it.
- **Skills:** `/add-project` (content), `/figma-implement` (Workflow A), `/figma-propose`
  (Workflow B), `/open-pr` (branch, commit, PR, never merge), plus third-party skills linked
  from `.agents/skills/`: Vercel's React and web design guidelines, and the design refinement
  set from `jakubkrehel/skills` (see **Refining the design**).
- **Subagents** (`.claude/agents/`): `figma-scout` (finds nodes, saves reads), `verifier`
  (runs checks and e2e, reports only failures), `design-qa` (Figma vs running page),
  `content-editor` (one project, parallel in worktrees), `reviewer` (diff vs these rules).
  The main session builds; the skills say when to call each one. Skip them for small changes.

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
| **WIP** (`439:51`) | Work in progress and reference: old `Frame 1`, an archive section with the unused project page directions and the old `Home`, and four more with the frames that had work filters (`585:590`), the work cards before role icons (`594:707`), the pages before the Atmosphere and text updates (`597:281`) and before the Clarity cards and 800px text (`601:1084`). Guidance only. |
| **Proposed from code** (`439:52`) | Code-originated changes waiting for review. Empty when nothing is pending. |

### Frame → route map

| Figma frame | Route | Notes |
| --- | --- | --- |
| `Home` (`599:302`) on Final | `/` (`app/page.tsx`) | Work list uses `Home cards — Editorial`: five projects, then three more per click. |
| `Project page — Editorial` (`599:650`) on Final | `/work/[slug]` | Full page: cover, overview, details, image sequence (spread, pair, full width), More work grid. |
| `Project page — Editorial, 1 image` (`596:660`), `…, 2 images` (`596:734`) on Final | `/work/[slug]` | Short pages: cover only; cover plus one full-width image. |
| `Home — mobile` (`599:446`), `Project page — Editorial, mobile` (`599:744`) on Final | `/`, `/work/[slug]` | 390px layouts, below the `md` breakpoint (768px). |
| `Home cards — Editorial` (`599:548`) on Final | `/` work list | Alternating cards (image right, then left) that replace `Work card`, at rest and on hover; each links to `/work/[slug]`. |
| `Link preview — Home` (`603:257`), `Link preview — Project` (`603:265`) on Final | `app/opengraph-image.tsx`, `app/work/[slug]/opengraph-image.tsx` | 1200 × 630 images shown when a link is shared, built with `lib/preview-image.ts`. |

### Component map

Code Connect isn't available on the Pro plan. Property ↔ prop details live in
`docs/design-sync/component-map.md`; keep it and this table up to date.

| Figma component | Code |
| --- | --- |
| `headline-text-block` | `components/sections/HeadlineCopy.tsx` (via `ContentSection`) |
| `Home cards — Editorial` (frame) | `components/sections/ProjectCard.tsx` (replaces `Work card`, now unused in Figma and code) |
| `Project page — Editorial` (frame) | `app/work/[slug]/page.tsx` with `components/project/*` |
| `Year range slider`, `Category filter`, `Category toggle`, `Work list empty` | Not in code for now: the work list has no filters |
| `Tooltip` | `components/ui/tooltip.tsx` (shadcn `Tooltip`; unused for now) |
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
  `text-card-tagline`, `text-card-description`, `text-label`, `text-caption`, `text-display-large`,
  `text-display-medium`, `text-display-small`). Each sets size,
  line height, tracking and weight, so don't add `font-*`, `leading-*` or `tracking-*` next to one.
  `pnpm tokens` also writes `lib/text-styles.generated.ts` so `cn` merges them correctly.

### Content

Projects are Markdown files in `content/work/` (see `content/README.md`), read only through
`lib/projects.ts`. Images live in `public/work/<slug>/`. A project without a `date` is a draft:
no page, not listed. `lib/projects.test.ts` checks every file there. Projects left off the site
are parked in `content/drafts/`, which nothing reads; move a file back to `content/work/` to use it.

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

### Refining the design

`/better-interface` reviews a page and ranks what to fix. The other `better-*` skills cover one area
each (layout, typography, colors, ui, motion, writing, accessibility). `/variant` builds three
versions of one component in the running page to choose from.

- This file wins over those skills. Use the existing tokens, text styles and components, even where
  a skill gives its own values. A finding that needs a new or changed token is a proposal for the
  Figma variable, never a hard-coded value.
- Show the findings and let the user choose before editing.
- Remove the `/variant` picker and the versions not chosen before committing.
- List every approved change under **Needs Figma sync**, then follow Workflow B.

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
