#!/usr/bin/env bash
# Usage: scripts/new_project.sh my-video
set -eu
name="${1:?usage: new_project.sh <project-name>}"
here="$(cd "$(dirname "$0")/.." && pwd)"
dest="./$name"
if [ -e "$dest" ]; then
  echo "Refusing to overwrite existing folder: $dest" >&2
  exit 1
fi
cp -r "$here/template" "$dest"
echo "Created $dest from the kinetic poster template."
echo "Next: cd $name && npm install && npm run stills"
