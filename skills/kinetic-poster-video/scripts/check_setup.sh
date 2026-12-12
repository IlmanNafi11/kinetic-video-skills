#!/usr/bin/env bash
# Check the machine can build kinetic poster videos. CPU only, no GPU needed.
set -u
fail=0
check() {
  if command -v "$1" >/dev/null 2>&1; then
    echo "OK   $1 $($1 --version 2>/dev/null | head -1)"
  else
    echo "MISS $1 - $2"
    fail=1
  fi
}
check node "install Node 20 or newer (https://nodejs.org)"
check npm "comes with Node"
check ffmpeg "install ffmpeg (apt/brew install ffmpeg), needed for final muxing"
check npx "comes with Node"
df -h . | tail -1 | awk '{print "Disk free: " $4 " (first render downloads ~170 MB of headless Chromium)"}'
exit $fail
