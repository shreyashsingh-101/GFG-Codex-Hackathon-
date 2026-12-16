#!/usr/bin/env bash
# Run from a Git checkout. Keep the exact source and test outputs for inspection.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
if [[ -n "$(git status --porcelain)" ]]; then
  echo "Commit or preserve pending work before verifying HEAD." >&2
  exit 1
fi
version=$(node -p 'require("./package.json").version')
dest=$(mktemp -d "../playground-release-XXXXXXXX")
zip="$dest/engineering-playground-$version.zip"
git archive --format=zip --prefix=engineering-playground/ HEAD -o "$zip"
unzip -tq "$zip"
unzip -q "$zip" -d "$dest"
git rev-parse HEAD
sha256sum "$zip"
cd "$dest/engineering-playground"
pnpm install --frozen-lockfile
pnpm peers check
pnpm audit --audit-level high
pnpm evidence --check
pnpm check
pnpm build
pnpm e2e
echo "Verified $zip"
