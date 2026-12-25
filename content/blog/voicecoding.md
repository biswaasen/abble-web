---
slug: voice-coding
title: "Voice coding in 2027: from Talon to talking to agents"
description: "Voice coding in 2027: Talon's spoken commands compared with talking to AI agents like Claude Code, Codex and Grok Build, and how to pick the right approach."
keyword: "voice coding"
cluster: "agents"
date: "2026-12-11"
updated: "2026-12-23"
faqs:
  - q: "What is voice coding?"
    a: "Voice coding is writing software by speaking instead of typing. With a command tool like Talon you speak letters, symbols and editing commands. With an AI coding agent such as Claude Code, Codex or Grok Build (formerly Cursor), you describe the change in plain sentences and the agent writes the code."
  - q: "Can you code by voice without using a keyboard at all?"
    a: "Yes, with a command tool such as Talon, which is built for hands free input: voice commands and dictation, mouse control with eye tracking, and noises like a pop to click. Most agent voice features and dictation apps, abble included, still need a key or a click to start."
  - q: "Does Codex have a voice mode?"
    a: "Yes. OpenAI's docs say that when your Codex CLI build supports it, /voice or F8 starts a voice conversation. In the ChatGPT desktop app you can select Dictate in the composer, or start a live ChatGPT Voice chat on a Plus, Pro, Business, Edu or Enterprise plan."
  - q: "Is talking faster than typing for coding?"
    a: "For prompts in plain language, usually. In a study by researchers at Stanford, the University of Washington and Baidu, people entered English text by speech at 153 words per minute against 52 on a phone keyboard, corrections included. For exact symbols and small edits, a keyboard or Talon's commands are more precise."
  - q: "Does abble work with Codex and Grok Build (formerly Cursor)?"
    a: "You can hold fn and dictate into Codex, Grok Build or any other app on your Mac. Claude Code's questions, permission requests and plans come to the notch as cards by themselves. Codex and Grok Build's agent can send you a card too, once you add abble to them as an MCP server."
---

Say "air bat cap" to a Mac running Talon and it types `abc`. Say "add a retry with backoff to the upload function and test it" to Claude Code and it edits the files. Both are voice coding, and they have very little in common.

Voice coding means writing software by speaking instead of typing, and in 2027 it comes in two kinds. Command tools like Talon let you speak keys, symbols and editing commands, with no keyboard at all. Talking to an AI agent such as Claude Code, Codex or Grok Build (formerly Cursor) means describing the change in plain sentences while the agent writes the code. The first gives you exact control; the second needs nothing more than ordinary dictation.

If Claude Code is your agent, start with our guide to [how to talk to Claude Code with your voice](/blog/claude-code-voice). I checked every product fact on the vendor's own site on 11 December 2026. abble is ours, and it belongs to the second kind.

## Talon, the command approach

A command tool asks you to learn a vocabulary first, and you still write the code yourself, one command at a time. Talon describes itself as hands free input for writing, coding, browsing and gaming. It runs on macOS High Sierra (10.13) or later, Windows 8 or later, and Linux on X11, though the docs say Wayland isn't supported or planned.

Its free speech engine, Conformer, installs from the Speech Recognition menu, and it also works with Dragon. Beyond voice, you can move the mouse with eye tracking and use noises, a pop to click and a hiss to scroll.

Commands live in `.talon` files, and Talon runs Python 3 inside the app, so a command can be as small as `select all: key(cmd-a)`. A Patreon tier, Talon+, adds features and support, and the site lists no price.

Talon knows no commands until you add scripts, and the docs point you to the community command set. That's where "air bat cap" comes from, and "snake hello world" typing `hello_world`. Say "help alphabet" or "help format" to see the rest.

Command mode runs phrases as commands, and dictation mode types anything that isn't one. You switch by saying "command mode" or "dictation mode", and pause with "go to sleep" and "wake up". Default editing commands include "copy that", "undo that" and "select all".

Language support comes in tags, switched on by voice or by themselves in apps such as VS Code, based on the window title. Talon also works with add-ons such as Cursorless, Rango and gaze-ocr. To start:

1. Download and install Talon from its site.
2. Open Talon's home folder, `~/.talon` on a Mac.
3. Clone the community command set into `~/.talon/user`.
4. Install Conformer from the Speech Recognition menu.
5. Practise with Talon Practice, the community README and the wiki at talon.wiki.

Talon beats everything else here on four counts. It's fully hands free, it controls any app rather than only typing text, it runs on Windows and Linux, and its speech engine is free. If typing hurts, I'd look here first. And it isn't a rival to agents, since its dictation mode can type a prompt like any other text.

## Talking to agents

Agents changed what your voice has to do. You don't say "open paren" or spell a variable name. You describe a feature, a bug or a refactor, and the agent edits the files, which is a job plain dictation does well.

Speech is fast, too. In a study by researchers at Stanford, the University of Washington and Baidu, people entered English text by speech at 153 words per minute against 52 on a phone keyboard, corrections included. Our post on [average typing speed vs speaking speed](/blog/average-typing-speed) covers that study and others.

In Claude Code, run `/voice` in the CLI, then hold Space while you talk or switch to tap mode. Anthropic says transcription is tuned for words like `regex`, `OAuth` and `JSON`, with your project and branch names as hints, and the VS Code extension has it too. You have to sign in with a Claude.ai account, so it doesn't work with an Anthropic API key, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry.

Codex's docs now live at learn.chatgpt.com and describe three voice features. In the CLI, when your build and session support it, `/voice` or F8 starts or stops a voice conversation, and `/voice mute`, `/voice stop` and `/voice settings` turn your microphone on or off, end the conversation and pick a voice. In the ChatGPT desktop app, which includes Codex, Dictate in the composer turns your speech into text you can edit before sending.

The third is ChatGPT Voice, a live conversation powered by GPT-Live, for starting work, checking progress or changing direction. It can start separate tasks and send follow up messages, and only one voice chat can be active at a time. On macOS, `Control-Shift-V` starts it when it's available. It can share an image of your front window as screen context, which you can turn off under Voice in Settings.

Grok Build, called Cursor until 30 November 2026, has dictation in the chat input: click the microphone, press Cmd+Shift+Space in the IDE, or hold Ctrl+M in the Agents Window. Our guide to [voice in Cursor, now Grok Build](/blog/cursor-voice) has the details.

|  | Dictate a prompt | Live voice conversation | Where audio goes | Needs |
|---|---|---|---|---|
| Claude Code | `/voice`, then hold Space | Not described in its docs | Anthropic's servers | Claude.ai account |
| Codex | Dictate in the ChatGPT desktop app | `/voice` or F8 in the CLI, ChatGPT Voice in the app | Not stated on the pages we checked | Plus, Pro, Business, Edu or Enterprise for ChatGPT Voice |
| Grok Build (was Cursor) | In the chat input | Voice chat on Grok Voice | Dictation not stated, voice chat zero retention with Privacy Mode | Signing in, for voice chat |

Dictation gives you text to read before you send it, which suits a detailed prompt full of file names. A conversation lets you steer and ask for status while the agent works. But the agent talks back, so it suits a private room or headphones better than an open office.

## Answering the agent while it works

Agents stop and wait. Claude Code asks permission to run commands, asks multiple choice questions, and shows plans for approval. A spoken prompt doesn't help if you then go back to the terminal for every "can I run this?"

That's the part abble handles. Claude Code's questions, permission requests and plans drop from the MacBook notch as cards, and you click or hold fn and say the answer. Risky or destructive commands still need a click. Requests queue up ("1 of 3") with a badge on the notch, and a "Claude finished" pill tells you when it's done.

It works through Claude Code's hooks, in Terminal or in Grok Build's or VS Code's terminal. Codex, Grok Build's own agent and others can ask you in the notch too, once you [connect them with one command](/support#agents). They choose when to ask: abble doesn't read or answer their own approval prompts.

For everything else, abble is dictation. Hold fn, talk and let go, and the text lands in Terminal, the Codex composer, Grok Build's chat, a code comment or a commit message. It turns your speech into text on the Mac, with an on-device speech model and Apple's speech engine as a backup, so it works offline. Fix a name or a code term once it's typed, and abble learns the spelling. The audio, the words it learns and text from your screen never leave the Mac.

It isn't hands free, since you hold a key while you talk, and it's Mac only, on macOS 26 or later with Apple silicon. It costs {price} once, with the notch cards included, no subscription and a 7 day money back guarantee.

## An example prompt

This is an example, not a recording. Your upload function fails on flaky connections, so you hold a key and tell the agent: "Add a retry with backoff to the upload function. Try three times at most and log each failure. Then add a test that fakes two failures."

With Talon you'd write that fix yourself, command by command. With the agent, three sentences do it, and your job moves to reading what it wrote.

## Which approach suits you?

If you can't or shouldn't use a keyboard and mouse, start with Talon. If you mostly direct agents on a Mac, use hold to talk dictation for prompts, plus your agent's own voice features. If you like to think out loud, try Codex's ChatGPT Voice or Grok Build's voice chat, which talk back. If you run long Claude Code sessions and switch away, the notch cards save trips back to the terminal.

Whatever you use, lead with the outcome, name the file, function and test, read before you send, and approve risky commands by hand. To go deeper, see [our Claude Code voice guide](/blog/claude-code-voice). To try the notch cards, [download abble](/#install). No account needed: use it free for 7 days, or buy it now for {price}, with a 7 day money back guarantee.

## Sources

- [Talon home page](https://talonvoice.com/), [Talon docs: Getting started](https://talonvoice.com/docs/reference/official.html), [Talon docs: Default commands](https://talonvoice.com/docs/reference/voice-control.html) and the [talonhub/community command set](https://github.com/talonhub/community) linked from Talon's docs: platforms, setup, Conformer, Dragon, Python, eye tracking, noises, Talon+, modes, editing commands, alphabet, formatters and language tags. Checked 11 December 2026
- [Anthropic: Claude Code voice dictation](https://code.claude.com/docs/en/voice-dictation): `/voice`, signing in, where audio goes. Checked 11 December 2026
- [OpenAI: Codex developer commands (CLI)](https://learn.chatgpt.com/docs/developer-commands?surface=cli), [Codex prompting](https://learn.chatgpt.com/docs/prompting), [ChatGPT Voice](https://learn.chatgpt.com/docs/features/voice.md) and [ChatGPT desktop app commands](https://learn.chatgpt.com/docs/reference/commands): `/voice`, F8, mute, stop and settings; Dictate in the composer; GPT-Live, plans and screen context; Control-Shift-V on macOS. Checked 11 December 2026
- [Grok Build docs: Voice chat](https://docs.grok.com/build/agents-window/agent/voice-chat) and [Prompting agents](https://docs.grok.com/build/agents-window/agent/prompting): Grok Build dictation and voice chat. Checked 11 December 2026
- [Grok: Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build): rename date. Checked 11 December 2026
- [Ruan, Wobbrock, Liou, Ng and Landay (2017), Comparing Speech and Keyboard Text Entry for Short Messages in Two Languages on Touchscreen Phones](https://faculty.washington.edu/wobbrock/pubs/ubicomp-17.pdf), PACM IMWUT 1(4): speech at 153 words per minute against 52 on a phone keyboard in English
