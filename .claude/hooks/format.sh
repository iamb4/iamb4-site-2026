#!/usr/bin/env bash
# PostToolUse (Edit|Write): format the file the agent just changed with Biome.
# Biome skips files it doesn't handle (Markdown, images) without failing.
file=$(jq -r '.tool_input.file_path // empty')
[ -n "$file" ] && [ -f "$file" ] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
pnpm exec biome format --write --no-errors-on-unmatched "$file" >/dev/null 2>&1
exit 0
