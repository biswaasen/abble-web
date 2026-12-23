#!/bin/sh
set -eu

say() { printf '%s\n' "$1"; }
stop() { printf '%s\n' "$1" >&2; exit 1; }

finish() {
  if [ ! -e "$app" ] && [ -e "$side/old.app" ]; then
    mv "$side/old.app" "$app" || stop "couldn't put the old abble back. it is safe at $side/old.app."
  fi
  rm -rf "$tmp" "$side"
}

install() {
  latest=https://abble.abbleapp.workers.dev/version.json
  app=/Applications/abble.app
  running='^/([^ ]| [^-/])*/Contents/MacOS/abble$'

  [ "$(uname -s)" = Darwin ] || stop "abble is for the Mac only."
  [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] || stop "abble needs a Mac with Apple silicon."
  [ "$(sw_vers -productVersion | cut -d. -f1)" -ge 26 ] || stop "abble needs macOS 26 or later."
  [ -w /Applications ] || stop "this account can't add apps. ask the Mac's admin to run this."

  tmp=$(mktemp -d)
  side=$(mktemp -d /Applications/.abble.XXXXXX)
  trap finish EXIT
  trap 'exit 1' HUP INT TERM

  say "downloading abble"
  curl -fsSL "$latest" -o "$tmp/version.json" || stop "couldn't reach abble. check your internet and try again."
  url=$(plutil -extract url raw -o - "$tmp/version.json")
  sum=$(plutil -extract sha256 raw -o - "$tmp/version.json")
  curl -fL --progress-bar "$url" -o "$tmp/abble.zip" || stop "the download stopped. try again."
  printf '%s  %s\n' "$sum" "$tmp/abble.zip" | shasum -a 256 -c - >/dev/null 2>&1 || stop "the download didn't match. nothing was installed. try again."
  ditto -xk "$tmp/abble.zip" "$tmp/new"
  codesign --verify --deep --strict "$tmp/new/abble.app" 2>/dev/null || stop "the download is damaged. nothing was installed. try again."

  ditto "$tmp/new/abble.app" "$side/new.app" || stop "couldn't copy abble. free up some space and try again. nothing was changed."

  if [ -e "$app" ]; then
    pkill -f "$running" || true
    for _ in 1 2 3 4 5 6 7 8 9 10; do
      pgrep -f "$running" >/dev/null || break
      sleep 0.5
    done
    mv "$app" "$side/old.app" || stop "couldn't replace the old abble. move it to the Trash and try again."
  fi
  mv "$side/new.app" "$app" || stop "couldn't add abble to Applications. try again."

  say "connecting your agents"
  "$app/Contents/MacOS/abble" connect </dev/null || true
  open "$app"
  say "done. abble is in your notch."
}

install
