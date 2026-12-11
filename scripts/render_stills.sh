#!/usr/bin/env bash
# Usage: scripts/render_stills.sh <project-folder>
# Renders one still per scene (mid-scene frames) for self-review.
set -eu
proj="${1:?usage: render_stills.sh <project-folder>}"
cd "$proj"
mkdir -p out/stills
# Mid-scene frames for the default BEATS table at 30 fps (see src/theme.ts).
for f in 26 68 118 160 200 248 296; do
  npx remotion still src/index.ts KineticExample "out/stills/frame-$f.png" --frame="$f"
done
echo "Stills in $proj/out/stills - look at every one before rendering video."
