---
name: open-pr
description: Branch, commit and open a pull request for the current change in this repo, without merging. Use at the end of any change when the user asks to commit, push or open a PR, or when another project skill says to finish with open-pr.
argument-hint: [branch name]
---

# Open a PR

Agents open PRs; the user merges. Never run `gh pr merge` or push to `main`.

1. **Scope.** `git status` and `git diff`. Commit only the files that belong to this change.
   Leave unrelated edits (other features, a changed CLAUDE.md you didn't write) uncommitted, and
   tell the user. Never commit `.env*` except `.env.example`.
2. **Branch.** If on `main`, create a short kebab-case branch from an up-to-date `main`
   (`git pull`, then `git switch -c <name>`). If the change depends on an open PR's branch,
   branch from that and say so in the PR.
3. **Check.** `pnpm check` must pass. For UI changes, run the `verifier` subagent too (build
   and e2e).
4. **Commit.** One sentence, capitalized, ending with a period, saying what changed
   ("Split the Twitter and Clarity projects and add Talentsky."). Add a short body if it helps.
   End with the attribution trailer.
5. **Push** with `-u origin <branch>`.
6. **PR.** `gh pr create --base main` using `.github/pull_request_template.md`:
   Summary, Testing (what actually ran and its result), Screenshots (UI changes) and
   **Needs Figma sync** (say "None" when there's nothing).
7. **Screenshots** (UI changes only), once the PR has a number. Capture the pages the change
   touches at phone and desktop widths:
   - before: `pnpm screenshots <pr> before https://iamb4.vercel.app <path…>` (the live site,
     which is `main`);
   - after: run the branch (`pnpm build && pnpm start -p 3300`), then
     `pnpm screenshots <pr> after http://localhost:3300 <path…>`.
   Add `--full` when the change is below the first screen. The script pushes the images to the
   [iamb4/pr-screenshots](https://github.com/iamb4/pr-screenshots) repo (images only) and prints Markdown; put it under
   **Screenshots** in the PR body (`gh pr edit <pr> --body-file`).
8. **Report** the PR link and anything left uncommitted.
