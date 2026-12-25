---
slug: claude-voice-mode
title: "Claude voice mode vs dictation: which to use for work"
description: "Claude voice mode is a spoken chat, while dictation gives you text to edit. Where each runs, its limits, and which to use for work, from Anthropic's docs."
keyword: "claude voice mode"
cluster: "agents"
date: "2026-12-11"
updated: "2026-12-23"
faqs:
  - q: "Does Claude have a voice mode?"
    a: "Yes. Anthropic's help centre describes voice mode as a full spoken conversation: you talk to Claude, and Claude talks back. It's on every plan, in the Claude mobile apps, Claude Desktop and on the web."
  - q: "Is Claude voice mode free?"
    a: "Yes. Anthropic lists voice mode on the Free plan as well as Pro, Max, Ultra, Team and Enterprise. Voice conversations count toward your plan's regular usage limits."
  - q: "Can I use voice mode in Claude Code?"
    a: "No. Anthropic says dictation is available in Claude Code and Claude Cowork, but voice mode isn't. In the Claude Code CLI you run /voice, hold Space and speak, and your words appear in the prompt for you to edit before you send."
  - q: "Does Claude voice mode save recordings?"
    a: "Not by default. Anthropic says your speech is converted to text, the recording is deleted, and the transcript is saved in your chat history. On some plans you can opt in to sharing recordings to help improve voice mode and dictation."
  - q: "What languages does Claude voice mode support?"
    a: "Anthropic says voice mode supports many languages, and support for languages other than English is in beta. You set the spoken language in Claude's voice settings, and changing the app's display language doesn't change it."
---

Say you're walking to get coffee with a design problem in your head. Talking it through with Claude out loud, and hearing it answer, is a good use of ten minutes. Now say you're back at your desk and need Claude Code to fix a failing test. You don't want a conversation. You want a prompt you can read before it runs.

That's the whole difference. **Claude voice mode is a spoken conversation, and dictation turns your speech into text you can edit.** For work, I'd use voice mode for thinking out loud and dictation for anything that ends up as a prompt, a message or code. Voice mode isn't available in Claude Code at all, so for coding the choice is made for you. Our guide on [how to talk to Claude Code with your voice](/blog/claude-code-voice) covers the coding side in depth.

## How I looked at it

I read Anthropic's help centre articles on voice mode and dictation, and the Claude Code voice dictation docs, on 11 December 2026. Everything below about Claude comes from those pages. abble, which comes up near the end, is our app.

## What Claude voice mode does

Anthropic's [voice mode article](https://support.claude.com/en/articles/11101966-use-voice-mode) describes it as a full conversation in both directions: you speak to Claude, and Claude speaks back. It's on every plan, from Free to Enterprise, in the Claude mobile apps, Claude Desktop and the web.

On the web and in the desktop app, you start a chat and click the sound wave icon at the lower right. On a phone, you tap the voice icon next to the microphone, pick a voice and start talking. You can move between voice and text in the same chat, and the context carries over.

By default Claude listens the whole time and replies when you pause. A second mode has you hold a button while you speak, which Anthropic suggests for noisy places. Voice mode can use the tools you've connected, like Gmail, Google Calendar, Google Docs and Slack. On the Free plan you can connect one tool, and paid plans can connect more.

Your audio isn't kept by default. Anthropic says your speech is converted to text, the recording is deleted, and the transcript is saved in your chat history.

## Where voice mode stops

A few of the limits Anthropic lists matter for work.

First, it isn't in Claude Code or Claude Cowork. In Anthropic's words, "dictation is available but voice mode isn't." If your work happens in a terminal, voice mode isn't an option.

Second, voice conversations count toward your plan's regular usage limits, the same as typed ones. Claude Fable isn't available in voice mode, and languages other than English are in beta. Anthropic also says voice mode works best on a phone, that background noise or other voices can throw off its listening, and that it uses more battery than text.

The bigger limit is the format. A spoken answer is gone once it's said. You can read the transcript in your chat history afterwards, but you can't edit what you said before Claude acts on it. For a quick question, that's fine. For a prompt that has to be exact, it's the wrong tool.

## What dictation gives you instead

Dictation puts what you say into the text box, and you decide what happens next. Claude replies in text, as usual. You get to read your words, fix a name, add a line and only then send.

In Claude's phone apps, [you tap the microphone](https://support.claude.com/en/articles/10065434-use-dictation-on-claude-mobile) on the right of the chat box, speak, then tap the arrow to send. It's on every plan, in 12 languages including Hindi, and Anthropic deletes the audio once it's converted to text.

In Claude Desktop on a Mac, [quick entry](https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac) has a dictation shortcut. You press Caps Lock and talk, the words appear as you speak, and you review the text before you send it. It's off by default because it takes over Caps Lock, and it needs macOS 14 or later.

In Claude Code, you run `/voice` in the CLI. [Anthropic's docs](https://code.claude.com/docs/en/voice-dictation) say you hold Space while you talk, your words appear in the prompt as you speak, and by default nothing is sent until you press Enter. The audio is streamed to Anthropic's servers rather than processed on your machine, and you need to sign in with a Claude.ai account, not an API key. Transcription doesn't count toward your usage limits. It's tuned for coding words like regex, OAuth and JSON, and it adds your project and branch names as hints. Hindi is one of its 20 languages.

## The same task both ways

Take an example. Say a nightly job that sends invoices has started failing, and you suspect the retry logic.

With voice mode on your phone, you'd talk it through: what changed last week, what the logs showed, which fix feels safest. Claude talks back, you push on its answer, and ten minutes later you have a plan in your head and a transcript in your chat history.

With dictation in Claude Code, you'd sit down, hold Space and say: "The invoice job fails after the second retry. Look at the retry helper in the billing worker, find why it gives up early, and write a test that reproduces it." You read the prompt, fix any name it got wrong, and press Enter.

The first is thinking and the second is instructing. I'd happily use both in one day, but only the second belongs in the terminal.

## Dictation outside Claude

Most work talk doesn't happen in Claude at all. It's Slack replies, emails, docs and tickets. Claude's dictation works in Claude's own boxes, so for the rest you need dictation at the system level.

On a Mac, [Apple Dictation](https://support.apple.com/guide/mac-help/mh40584/mac) works anywhere you can type; turn it on in System Settings > Keyboard > Dictation. Dictation apps do the same with more control, and our roundup of [free speech to text apps](/blog/free-speech-to-text-apps) covers the ones that cost nothing.

This is also where abble fits. You hold fn in any app, Claude Code included, talk and let go, and the text is pasted in. Speech is turned into text on your Mac, with Apple's engine as a backup, so it works offline. When Claude Code asks a question, wants permission or proposes a plan, a card drops from the notch and you answer with a click or by voice. Risky commands still need a click. The Claude app can ask you in the notch too, once you [add abble to it](/support#agents).

If you code by voice more broadly, [voice coding](/blog/voice-coding) compares command tools like Talon with talking to agents, and we have a separate guide to [using your voice in Cursor, now Grok Build](/blog/cursor-voice).

## What I'd use for work

Use voice mode when you're away from your desk, want to think out loud, and are happy to hear Claude's answer rather than read it. Use dictation for anything that becomes a prompt, a message or code, because you get to read it first. In Claude Code, dictation is the only voice option, and `/voice` is a good start if you sign in with a Claude.ai account.

If you're wondering whether talking really saves time over typing, we looked at the research in [average typing speed vs speaking speed](/blog/average-typing-speed).

For every way to talk to Claude Code, including answering its questions from the notch, read [how to talk to Claude Code with your voice](/blog/claude-code-voice). If you'd like to try abble's notch cards, you can [download it](/download). No account needed: use it free for 7 days, or buy it now for {price}, with a 7 day money back guarantee.

## Sources

- [Anthropic: Use voice mode](https://support.claude.com/en/articles/11101966-use-voice-mode), checked 11 December 2026: what voice mode is, plans and platforms, how to start, listening modes, tools, usage limits, audio deletion, languages in beta, Claude Fable, not in Claude Code or Cowork
- [Anthropic: Use dictation on Claude Mobile](https://support.claude.com/en/articles/10065434-use-dictation-on-claude-mobile), checked 11 December 2026: how dictation works, plans, 12 languages, audio deletion
- [Anthropic: Use quick entry with Claude Desktop on Mac](https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac), checked 11 December 2026: Caps Lock dictation, off by default, review before sending, macOS 14
- [Anthropic: Claude Code voice dictation](https://code.claude.com/docs/en/voice-dictation), checked 11 December 2026: /voice, hold Space, audio streamed to Anthropic, Claude.ai sign in, usage limits, coding vocabulary, 20 languages
- [Apple: Dictate messages and documents on Mac](https://support.apple.com/guide/mac-help/mh40584/mac), checked 11 December 2026: turning on Dictation
