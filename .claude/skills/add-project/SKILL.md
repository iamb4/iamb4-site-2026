---
name: add-project
description: Add, edit, split or merge work projects in content/work/. Use when the user shares copy (LinkedIn text, notes) or images for a project, asks for a new project page, or wants a project split into several or combined.
argument-hint: <project name or slug> [rough copy]
---

# Add or change a project

Projects are Markdown files in `content/work/` with images in `public/work/<slug>/`. Read
`content/README.md` first: it has every field and how images are laid out. Read projects only
through `lib/projects.ts`.

## One project

1. **Facts first.** You need: title, client, dates (`'YYYY'`, `'YYYY-MM'` or `'YYYY-MM-DD'`),
   role, categories (from `data/work.ts`: design, engineering, identity, apparel) and at least
   one image for the cover. Ask in one question for anything missing. Never invent dates,
   clients or numbers.
2. **Images.** `pnpm images <slug> <file…>` converts them and prints an `images:` stub. Write
   real alt text for every image by looking at it (Read the webp). Pick the cover: the
   strongest wide image; set `focus` if the subject is off-centre.
   No images yet: make a placeholder cover (the `talentsky` project shows how) and say so.
3. **Copy.** Turn rough copy into the site's voice: plain, first person, past tense, short
   sentences. `summary` is one or two sentences for the card. The body is one intro paragraph
   and, if there's more, a few `- **Label.** sentence` bullets. Keep every claim the user gave
   (numbers, promotions); drop résumé filler ("leveraged", "spearheaded").
4. **Draft or published.** No `date` = draft (hidden). Only publish when the user gave dates.
   Projects left off the site are parked in `content/drafts/`; `git mv` one back to
   `content/work/` to use it.
5. **Check.** `pnpm check`. `lib/projects.test.ts` names the file and field that's wrong.

## Split or merge

- Decide which images go where and say it in your reply, so the user can correct it.
- Move images with `git mv` into the new slug's folder and update every `src`.
- Keep the old slug for the part that keeps the old meaning, so existing links still work.
- Link related projects to each other in the body (`[Name](/work/slug)`).
- `grep -rn "<old-slug>" lib e2e` for tests that name the slug, and update them.

## Several projects at once

Run one `content-editor` subagent per project, in parallel, each with `isolation: worktree`,
so each project is its own branch. Give each one the copy, image paths and facts for its
project. Then run the `verifier` subagent on each branch and finish with the `open-pr` skill,
one PR per project.

## Finish

Finish with the `open-pr` skill. Content changes need no Figma sync.
