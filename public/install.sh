#!/bin/sh
set -eu

say() { printf '%s\n' "$1"; }
stop() { printf '%s\n' "$1" >&2; exit 1; }

install() {
  latest=https://abble.abbleapp.workers.dev/version.json
  app=/Applications/abble.app

  [ "$(uname -s)" = Darwin ] || stop "abble is for the Mac only."
  [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] || stop "abble needs a Mac with Apple silicon."
  [ "$(sw_vers -productVersion | cut -d. -f1)" -ge 26 ] || stop "abble needs macOS 26 or later."
  [ -w /Applications ] || stop "this account can't add apps. ask the Mac's admin to run this."

  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT

  say "downloading abble"
  curl -fsSL "$latest" -o "$tmp/version.json" || stop "couldn't reach abble. check your internet and try again."
  url=$(plutil -extract url raw -o - "$tmp/version.json")
  sum=$(plutil -extract sha256 raw -o - "$tmp/version.json")
  curl -fL --progress-bar "$url" -o "$tmp/abble.zip" || stop "the download stopped. try again."
  printf '%s  %s\n' "$sum" "$tmp/abble.zip" | shasum -a 256 -c - >/dev/null 2>&1 || stop "the download didn't match. nothing was installed. try again."
  ditto -xk "$tmp/abble.zip" "$tmp/new"
  codesign --verify --deep --strict "$tmp/new/abble.app" 2>/dev/null || stop "the download is damaged. nothing was installed. try again."

  if [ -e "$app" ]; then
    pkill -x abble || true
    rm -rf "$app" || stop "couldn't replace the old abble. move it to the Trash and try again."
  fi
  ditto "$tmp/new/abble.app" "$app"

  open "$app"
  say "done. abble is in your notch."
}

install
