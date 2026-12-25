---
slug: claude-code-voice
title: "How to talk to Claude Code with your voice"
description: "Talk to Claude Code with your voice on a Mac: its own /voice dictation, macOS Dictation, and answering Claude's questions by voice from the notch."
keyword: "claude code voice"
cluster: "agents"
date: "2026-12-11"
updated: "2026-12-23"
faqs:
  - q: "Does Claude Code have a voice mode?"
    a: "Yes. The Claude Code CLI has its own voice dictation: run /voice, then hold Space while you talk, or switch to tap mode with /voice tap. Your speech is transcribed into the prompt, and you can mix it with typing."
  - q: "Can I use Claude Code voice dictation with an API key?"
    a: "No. Anthropic's docs say /voice needs you to sign in with a Claude.ai account. It isn't available when Claude Code runs on an Anthropic API key directly, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry."
  - q: "Does Claude Code voice dictation work offline?"
    a: "No. Claude Code streams your audio to Anthropic's servers for transcription, so it needs a connection. For speech that stays on your Mac, use macOS Dictation in a language Apple processes on the Mac, or a dictation app that runs locally."
  - q: "Can I answer Claude Code's permission prompts by voice?"
    a: "Not with Claude Code's own /voice, which only fills in the prompt box. abble, our Mac app, shows Claude Code's questions, permission requests and plans as cards from the MacBook notch, and you can hold fn and say \"allow\". Risky commands still need a click."
  - q: "What languages does Claude Code voice dictation support?"
    a: "Anthropic lists 20, including English, Spanish, French, German, Hindi, Japanese and Korean. Dictation follows Claude Code's language setting and falls back to English if your language isn't supported."
---

Say you've asked Claude Code to fix a failing test, and gone to your browser while it works. Soon it wants to run a command. It asks, then waits, and you only find out when you switch back.

That gap shapes how I think about Claude Code voice input. You can talk to Claude Code three ways today: its own `/voice` dictation, macOS Dictation, or a dictation app that types into any window. All three help you speak a prompt. None lets you answer Claude while it works, and that's what abble adds: **when Claude Code asks a question or wants permission, a card drops from the MacBook notch and you answer it by voice.**

I'm building abble, so it's ours, and I'll say plainly where it stops. Everything else comes from Anthropic's Claude Code docs and Apple's Dictation guide, checked on 11 December 2026.

## Two jobs for your voice

Prompts for coding agents are long: the bug, the files, what you tried, what done looks like. Talking is usually quicker than typing (our post on [average typing speed](/blog/average-typing-speed) has the studies), and it's easier to give an agent the context it needs.

Then, while Claude works, it stops to ask. Can I run this command? Which option do you want? Is this plan OK? So your voice has two jobs: writing the prompt, and answering Claude while it works.

## Claude Code's own voice dictation

Run `/voice` in the CLI and Claude Code checks your microphone. On a Mac, macOS first asks if your terminal app may use it, and that choice sticks. Four commands control it:

- `/voice` turns dictation on or off and keeps the current mode.
- `/voice hold` records while you hold Space. This is the default.
- `/voice tap` starts on one tap of Space and sends on the next.
- `/voice off` turns it off.

In hold mode, hold Space until the footer shows it's listening, talk, and let go. Your words land at the cursor, so you can mix typing and talking before you press Enter. To skip the short warm up while it detects the held key, the docs suggest tap mode or a modifier combination such as `meta+k`.

In tap mode, a transcript of three words or more is submitted for you. Anything shorter is inserted but not sent, so a stray tap can't fire off a prompt. A tap recording stops by itself after 60 seconds without recognised words, or after 10 minutes. Esc or Ctrl+C throws any recording away.

Set `"autoSubmit": true` in the `voice` settings object and hold mode sends when you let go, again only for three words or more. Dictation follows Claude Code's `language` setting and defaults to English, with 20 languages from Czech to Ukrainian. The key action, `voice:pushToTalk`, can be moved off Space in `~/.claude/keybindings.json`. Anthropic says transcription is tuned for words like `regex`, `OAuth` and `JSON`, with your project name and git branch added as hints.

You have to sign in with a Claude.ai account, so it won't work on an Anthropic API key, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry. Audio is streamed to Anthropic's servers rather than processed locally, though it doesn't count against your usage limits.

It needs a local microphone, so cloud sessions and SSH are out, and it only fills the prompt box. The VS Code extension has it too, with the same account rule, but not in remote sessions such as SSH, Dev Containers or Codespaces.

## macOS Dictation and dictation apps

Apple says you can dictate anywhere you can type, a terminal included. Click into the prompt, press the Microphone key or your Dictation shortcut, talk, and press Esc. It's free, and for many languages Apple processes it on the Mac; Keyboard settings show which. Our guide to [using dictation on a Mac](/blog/how-to-use-dictation-on-mac) covers setup.

Don't say "new line", because Apple treats it as Return and Return sends your prompt; Claude Code's docs list Ctrl+J for a line break in any terminal. And expect to fix library names and file paths by hand. Apple built Dictation for everyday speech, and its guide doesn't describe a custom word list.

A dictation app types into whatever window is in front: Claude Code in Terminal, Grok Build's chat, VS Code, Slack. Most add your own vocabulary and text replacements, and keep listening when you pause to think.

They differ on price and on where your audio goes. Our roundup of [the best dictation software](/blog/best-dictation-software) compares them, and our guide to [voice in Cursor, now Grok Build](/blog/cursor-voice) covers its own options. None of them does the second job.

## What Claude waits for

Anthropic's docs describe three moments when Claude Code waits for you. It asks permission to run a command or edit a file, if your settings say to ask first. It asks one to four multiple choice questions through its `AskUserQuestion` tool. And in plan mode, it shows a plan through `ExitPlanMode` and waits for approval before it edits anything.

If you've switched away, you don't see any of it. Hooks are how other programs find out. A hook is a command or HTTP call that Claude Code runs on events such as `PermissionRequest`, `PreToolUse`, `Notification` and `Stop`.

The docs say a `PermissionRequest` hook can return allow or deny, and a hook can supply answers to `AskUserQuestion`. Hooks live in settings files such as `~/.claude/settings.json`, and they're the door abble uses.

## How abble's notch cards work

abble lives in the MacBook's notch. Hold fn, talk and let go, and it types into any app. For the second job it listens to Claude Code's hooks.

When Claude Code asks a question, wants permission or proposes a plan, a blue card drops from the notch over whatever you're doing. That works with Claude Code in Terminal, Grok Build (formerly Cursor) or VS Code. Click an answer, or hold fn and say it: "go ahead", "allow", or a longer instruction. When Claude finishes, a notice tells you to look back.

One rule we didn't bend: risky commands like `rm -rf` or `sudo` need a click. A word said across the room shouldn't be enough to delete a folder.

abble is Mac only, on macOS 26 or later with Apple silicon, and connects to Claude Code through its hooks. A Claude Code session in the Claude desktop app takes answers only in its own window, so there abble shows a notice pointing you back to it. Other agents can ask you in the notch once you [add abble to them as an MCP server](/support#agents). abble costs {price} once, with the Claude Code cards and dictation both included, no subscription and a 7 day money back guarantee; see [pricing](/pricing).

Dictation runs on the Mac, with an on-device speech model and Apple's speech engine as a backup, so the audio never leaves your Mac and it works offline. The Claude Code cards stay on the Mac too.

## An example, start to finish

This is an example, not a recorded session. You hold fn and say: "Fix the failing login test. It broke after the token refresh change in the auth middleware. Don't touch the session code, and run the auth tests when you're done." That's 29 words, and Claude gets the goal, the likely cause, a limit and a finish line.

You switch to your browser. In plan mode, a card shows Claude's plan, and you hold fn and say "go ahead". Later a permission card asks to run the test suite, and you say "allow". Had it wanted to clear a build folder with `rm -rf`, that card would wait for your click.

## Which one I'd use

|  | Claude Code `/voice` | macOS Dictation | abble |
|---|---|---|---|
| Where it works | Claude Code CLI, VS Code extension | Any text field on the Mac | Any text field on the Mac |
| Where audio goes | Anthropic's servers | On the Mac, many languages | On the Mac |
| Answers Claude's questions | No | No | Yes, from the notch |
| Needs | A Claude.ai account | Nothing extra | macOS 26, Apple silicon |
| Cost | Included, not counted against usage | Free | [{price} once](/pricing) |

Only `/voice` runs on Linux and Windows, so start there if that's your system, or if you only want to speak prompts. If you want your speech to stay on your Mac, use macOS Dictation or an app that runs on the device. If you run long sessions and switch away while Claude works, the notch cards save you the trips back.

Whichever you pick, say the goal first. Read the transcript before you press Enter, since file names and libraries are where any speech engine slips, and leave auto send off until you trust it. And read every command before you allow it.

For the wider picture, see [voice coding in 2027](/blog/voice-coding). To try the notch cards, [download abble](/download). No account needed: use it free for 7 days, or buy it now for {price}, with a 7 day money back guarantee.

## Sources

- [Anthropic: Claude Code voice dictation](https://code.claude.com/docs/en/voice-dictation), checked 11 December 2026
- [Anthropic: Claude Code hooks reference](https://code.claude.com/docs/en/hooks), checked 11 December 2026
- [Anthropic: Claude Code interactive mode (multiline input)](https://code.claude.com/docs/en/interactive-mode), checked 11 December 2026
- [Apple: Dictate messages and documents on Mac](https://support.apple.com/guide/mac-help/mh40584/mac), checked 11 December 2026
