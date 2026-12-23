#!/bin/sh
set -eu

connect() {
  app=/Applications/abble.app
  needs=1.9.6
  have=$(plutil -extract CFBundleShortVersionString raw -o - "$app/Contents/Info.plist" 2>/dev/null) || have=0

  if [ "$(printf '%s\n' "$needs" "$have" | sort -V | head -n 1)" = "$needs" ]; then
    "$app/Contents/MacOS/abble" connect </dev/null
  else
    script=$(curl -fsSL https://abble.si/install.sh) || { printf '%s\n' "couldn't reach abble. check your internet and try again." >&2; exit 1; }
    printf '%s\n' "$script" | sh
  fi
}

connect
