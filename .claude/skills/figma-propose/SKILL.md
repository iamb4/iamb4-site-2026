---
name: figma-propose
description: Propose code-side UI changes back to Figma on the "Proposed from code" page (Workflow B in CLAUDE.md). Use when the user says "sync to Figma", or to turn a PR's Needs Figma sync list into Figma proposals.
argument-hint: <PR number or list of changes>
---

# Code → Figma (proposal)

Code → Figma is always a **proposal**. Write only on **Proposed from code** (`439:52`) in file
`FfniG3sIMLyGUlQ6LCmUSc`. Never edit Final (`0:1`) or Components (`439:50`).

1. **Collect** the changes: from the PR body's **Needs Figma sync** section (`gh pr view <n>`),
   or from the user.
2. **Before a large write** (a new screen, many layers), ask the user to save a named version in
   Figma (File → Save to version history). The tools can't.
3. **Load `/figma-use`** before any `use_figma` call.
4. **Build:**
   - **Small changes** (variant, token, field): a frame on Proposed from code, built from
     instances of existing library components bound to existing variables (IDs in
     `docs/design-sync/figma-state.json`). No raw hex, no detached instances.
   - **New or heavily changed screens:** capture the running page (`pnpm dev`) onto Proposed
     from code, then replace raw layers with real component instances where possible.
   - **Token changes:** describe the variable change in a frame note. Never overwrite a
     variable without the user's approval.
5. **Label** each proposal frame `Proposed: <what> (PR #<n>)` and add a short note frame
   saying what changed and why.
6. **Report** the frame links and the read and write counts. The user reviews and moves
   approved work to Final.
