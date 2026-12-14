---
name: figma-implement
description: Implement or sync a Figma frame or component from the Final page into code (Workflow A in CLAUDE.md). Use when the user shares a figma.com link and says "implement this", "sync this frame", or asks to make the site match Figma.
argument-hint: <figma link or node id>
---

# Figma → code

Follow the Principles in CLAUDE.md. Figma wins. Implement only from the **Final** page (`0:1`).
File key: `FfniG3sIMLyGUlQ6LCmUSc`.

## Steps

1. **Scout (subagent).** Run the `figma-scout` subagent with the link or node. It checks
   `docs/design-sync/figma-state.json` first, uses `get_metadata`, records new node IDs, and
   returns the nodes to build plus a short spec. If the node isn't on Final, stop and tell the
   user: WIP frames are guidance only.
2. **Design context.** Load `/figma-design-to-code`, then call `get_design_context` and
   `get_screenshot` on **only** the nodes the scout returned. Never on a whole page.
3. **Build (you).**
   - Use the components in CLAUDE.md's Component map and `docs/design-sync/component-map.md`.
   - Use tokens only: color variables, spacing steps, the `text-*` styles. No hard-coded
     values. Never hand-edit `app/tokens.css`. If a variable is missing, run `pnpm tokens`
     after the Figma change, or list it under Needs Figma sync.
   - For a new component, start from shadcn (`pnpm dlx shadcn@latest add <name>`), restyle it
     with tokens and `cva` variants, and use the Figma component and variant names.
   - Update `docs/design-sync/component-map.md` and CLAUDE.md's maps if a mapping changed.
4. **Verify (subagents, in parallel).** Start `pnpm dev` in the background, then run, at the
   same time:
   - `verifier`: lint, typecheck, unit tests, build, e2e.
   - `design-qa`: the Figma node vs `http://localhost:3000/<route>` at 375, 768 and 1440 wide.
   Fix what they report. Repeat until both are clean or what's left is a deliberate code fix.
5. **Review (subagent).** Run `reviewer` on the diff. Fix the real issues.
6. **Finish.** Use the `open-pr` skill. Put code-side fixes (breakpoints, overflow, hover
   states, anything Figma doesn't show) under **Needs Figma sync**.

Read budget: about 200 Figma reads a day. Say how many this run used.
