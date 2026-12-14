#!/usr/bin/env bash
# Stop: when the working tree has changes, run `pnpm check` (lint, typecheck,
# unit tests). On failure, exit 2 so the output goes back to the agent, which
# fixes it before finishing. Runs once per stop: a stop that is already the
# result of this hook is let through, so a failure can't loop forever.
input=$(cat)
[ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ] && exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
[ -z "$(git status --porcelain)" ] && exit 0
if ! out=$(pnpm -s check 2>&1); then
  echo "pnpm check failed. Fix these before finishing:" >&2
  echo "$out" | tail -60 >&2
  exit 2
fi
exit 0
