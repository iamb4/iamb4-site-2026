# Figma ↔ Next.js Design Sync — Setup Plan

> **Archived (2026-12-14).** The setup this plan describes is done. `CLAUDE.md` holds the current workflow.

> **For Claude Code.** This plan sets up a two-way workflow between our Figma design file and this Next.js app. Work through the phases in order. **Stop at every 🛑 checkpoint** and wait for my approval before continuing. Keep changes small, and tell me if anything in this plan doesn't match what you find.

## Context

- **Figma file:** https://www.figma.com/design/FfniG3sIMLyGUlQ6LCmUSc/Design-1.1?node-id=157-9
  - File key: `FfniG3sIMLyGUlQ6LCmUSc`
  - Starting node: `157:9` (the link uses `157-9`)
- **Code:** this local repo (Next.js). Everything runs locally; the dev server is at `http://localhost:3000` unless the repo says otherwise.
- **Figma access:** the remote Figma MCP server (`https://mcp.figma.com/mcp`), Professional plan, Full seat.
- **State of both sides:** the design file and the app both exist, but they have drifted apart, and the design isn't finished.

## Core principles (follow these throughout)

1. **The design is the source of truth.** If Figma and code disagree, Figma wins, unless I decide otherwise for a specific item.
2. **Only implement "ready" designs.** Code must match frames and components that are marked *Ready for dev* (or that sit on the agreed "final" page). Frames that are still in progress are guidance only. Don't chase every draft change.
3. **Code → Figma changes are proposals.** Never edit ready frames or library components directly from code. Put code-originated changes on a **"Proposed from code"** page (or a Figma branch) for me to review and merge.
4. **Tokens flow from Figma to code.** Figma variables are the master copy. The theme/token file in code is generated from them and is not hand-edited.
5. **Reuse, don't recreate.** In code, use existing components (through the Code Connect mappings). In Figma, use existing components and variables, never hard-coded values.
6. **Small batches.** One component or one screen per task. Commit before each sync round so git is the undo.
7. **New components start from shadcn/ui.** When a component is needed that doesn't exist in the repo yet:
   1. Check whether shadcn/ui has a matching component (or a close base to build on).
   2. If so, add it with the shadcn CLI (`npx shadcn@latest add <component>`). Don't write it from scratch.
   3. Adjust it to match the Figma design through tokens/theme variables and variants (e.g. `cva` variants), keeping shadcn's structure and accessibility behavior (Radix primitives, keyboard and focus handling) intact.
   4. Only build from scratch if shadcn has nothing suitable. Say so when you do, and explain why.
   5. Name the component and its variants to match the Figma component where possible, so the Code Connect mapping stays simple.

## Rate-limit rules

- Read tools are limited to about **200 calls per day** (and a per-minute limit). Write tools (`use_figma`, `add_code_connect_map`, capture) are exempt.
- Prefer `get_metadata` (cheap structure) to find the right nodes **before** calling `get_design_context` or `get_screenshot` on specific nodes.
- Never call `get_design_context` on a whole page or a very large frame. Go node by node.
- Save what you learn to `docs/design-sync/` so we don't re-fetch it.

---

## Phase 0 — Check the connection

1. Confirm the Figma MCP server is connected (`/mcp`). If it isn't, tell me to run:
   `claude mcp add --transport http figma https://mcp.figma.com/mcp` and then sign in through `/mcp`.
2. Run `whoami`. Confirm it shows a **Full seat on a Professional (or higher) plan**. If it shows Starter or View/Collab limits, stop and tell me (the file may need to move into the paid team).
3. Confirm you can read the file: `get_metadata` on node `157:9`.
4. Confirm the write tools (`use_figma`, the code-to-canvas capture tool) are available. List the Figma tools you can see.

🛑 **Checkpoint:** report the seat/plan, the available tools, and what node `157:9` is.

## Phase 1 — Find out what exists (read-only, change nothing)

**Codebase:**
- Next.js version, App Router or Pages Router, list of routes.
- Styling approach (Tailwind, CSS modules, CSS-in-JS, etc.) and where tokens or theme values live.
- Component library: location, list of shared UI components, how variants are expressed (props, cva, etc.).
- Any existing design-system conventions.
- **shadcn/ui status:** is it already set up (`components.json`, `components/ui/`)? Which shadcn components are installed, and which have been modified? If it isn't set up, propose how to initialize it (`npx shadcn@latest init`) without breaking existing components. Don't run it until I approve.
- Which existing custom components could be replaced by, or rebuilt on, a shadcn equivalent (list them; don't change anything yet).

**Figma file:**
- Pages and their purpose (which look final, which are work in progress).
- Variables and styles (colors, type, spacing, radius, and modes such as light/dark).
- Local components and variants.
- Main screens/frames and which routes they appear to correspond to.
- Structural quality: are screens built from components and variables, or from loose layers with hard-coded values?

**Output:** write `docs/design-sync/audit.md` containing:
- A **token comparison**: Figma variable vs. code value, marked match / differs / missing on one side.
- A **component map**: Figma component ↔ code component, marked matches / differs / Figma only / code only.
- A **screen map**: Figma frame (with node id) ↔ route, with a short list of the visible differences.
- **Code-only items**: states, screens and edge cases that have no design.
- A **file-health note**: what in the Figma file needs cleanup before it can be a dependable source of truth.
- A rough **effort estimate** for each phase below.

🛑 **Checkpoint:** I'll review the audit and decide which side wins for anything unclear.

## Phase 2 — Decisions and agent rules

1. Run `create_design_system_rules` and use the output as a starting point.
2. Add a **"Design sync"** section to `CLAUDE.md` containing:
   - The Figma file link and key.
   - The page → purpose map (which page is "ready/final," which is WIP, the "Proposed from code" page).
   - The frame → route map from the audit (keep it updated).
   - The principles above, written briefly.
   - Where generated tokens live, with the note "do not hand-edit."
   - The two workflows from Phase 7.
3. Create a **"Proposed from code"** page in the Figma file if it doesn't exist (this is the only structural change to Figma in this phase).

🛑 **Checkpoint:** show me the CLAUDE.md changes before committing.

## Phase 3 — Tokens (Figma → code)

1. Fix any token problems in Figma that I approved in Phase 1 (missing variables, hard-coded values on key components). Show me the list before writing anything with `use_figma`.
2. Use `get_variable_defs` to generate the token/theme file in code (Tailwind config, CSS variables, whatever the repo uses). Mark it as generated in a header comment.
   - Map Figma variables onto **shadcn's theme CSS variables** (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--radius`, etc., including the dark-mode set), so shadcn components pick up the design automatically. Write a variable-mapping table into `docs/design-sync/tokens.md`. Flag Figma variables with no shadcn equivalent, and shadcn variables with no Figma source.
3. Replace hard-coded colors and spacing in shared components with the tokens.
4. Run the app and check for visual regressions on the main routes.

🛑 **Checkpoint:** summary of token changes plus anything that looks off.

## Phase 4 — Code Connect

1. Try creating **one** mapping (e.g. Button) with `add_code_connect_map`, or with the Code Connect CLI and a `.figma.tsx` file in the repo.
2. **If it fails** with a plan error (the Professional plan should allow one library and one framework, but this is unconfirmed): stop and tell me. We'll continue without Code Connect and keep the mappings in `docs/design-sync/component-map.md` instead.
3. If it works, map the **10–20 most-used components**, including variant ↔ prop mappings. Commit any Code Connect files.

🛑 **Checkpoint:** list of mapped components and any that couldn't be mapped.

## Phase 5 — Line up the core components

For each component pair the audit marked as *differs*, one per task:
1. Read the Figma component (`get_design_context` on that node only, plus `get_screenshot`).
2. Update the React component to match: variants, states, spacing, tokens. Keep the public API stable unless the Figma variants require a change; flag breaking changes.
3. For components that exist only in code: **don't** add them to the library. Capture or draw them on "Proposed from code" for review.

🛑 **Checkpoint** after each batch of about 5 components.

## Phase 6 — Screens, one route at a time

Only for frames marked ready (or ones I name):
1. Compare the frame (`get_screenshot` + `get_metadata`) with the running route.
2. Implement the differences using the mapped components and tokens.
3. Screenshot the running page and compare it with the frame. Report what still differs.
4. Put any missing states you find (loading, empty, error, long content) on "Proposed from code" instead of inventing the final design in code.

Don't try to do every screen now. Align the most important routes, then align the rest as we next work on them.

## Phase 7 — Ongoing workflows (document these in CLAUDE.md)

### A. Figma → code (the normal direction)
Trigger: I share a frame link and say "implement this" (or "sync this frame").
1. `get_metadata` → find the relevant nodes → `get_design_context` + `get_screenshot` on those nodes.
2. Implement with mapped components and tokens only. No hard-coded values. If the design needs a component the repo doesn't have, follow principle 7 (start from shadcn/ui).
3. Compare with the running app; report remaining differences.
4. List any small fixes made during implementation (breakpoints, overflow, missing hover states). These count as drift and need to go back to Figma as proposals.

### B. Code → Figma (when code changed first)
Trigger: I say "sync to Figma," or you made UI changes that weren't based on a Figma frame.
1. At the end of any task that changed UI without a Figma source, list those changes under **"Needs Figma sync."**
2. When asked to sync:
   - **Small changes** (new variant, changed token, added field): use `use_figma` to make the change **as a proposal** on "Proposed from code," using existing components and variables.
   - **New or heavily changed screens:** capture the running page from localhost with the code-to-canvas tool onto "Proposed from code," then rebuild raw layers with real components where you can.
   - **Token changes:** propose the variable change; don't overwrite the variable without my approval.
3. Never modify ready frames or library components directly. I'll review and merge.

---

## Guardrails (always)

- Commit before every sync round. Don't push without asking.
- Prefer working on a branch of the Figma file for large `use_figma` operations, if one is available.
- If a Figma frame is ambiguous or looks unfinished, ask instead of guessing.
- If a tool is missing, rate-limited or failing, stop and report it. Don't work around it with other APIs.
- Keep `docs/design-sync/` up to date (audit, component map, frame → route map).
