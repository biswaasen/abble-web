---
slug: cursor-voice
title: "How to use your voice in Cursor, now Grok Build"
description: "Cursor voice mode, now in Grok Build: the dictation shortcuts, live voice chat with the agent, and how to talk into the editor and terminal on a Mac."
keyword: "cursor voice mode"
cluster: "agents"
date: "2026-12-11"
updated: "2026-12-13"
faqs:
  - q: "Does Cursor have a voice mode?"
    a: "Yes, two kinds. Dictation, which Cursor first called Voice Mode, turns your speech into text in the chat input, and voice chat is a live spoken call with the agent, which answers out loud. Both are still there now that Cursor is called Grok Build."
  - q: "What is the keyboard shortcut for Cursor dictation?"
    a: "In the IDE, press Cmd+Shift+Space (Ctrl+Shift+Space on Windows and Linux) to turn dictation on and off. In the Agents Window, hold Ctrl+M while you talk, or click the microphone icon in any chat input. Voice chat has no shortcut; you start it with the Start voice chat button."
  - q: "Is Cursor now called Grok Build?"
    a: "Yes. SpaceX completed its purchase of Cursor in August 2026 and renamed the desktop app Grok Build on 30 November 2026, and the announcement says the IDE, agent sessions and outside models work as before. Cursor's docs pages now redirect to docs.grok.com."
  - q: "Can I use Cursor voice chat with an API key?"
    a: "No. The docs say you need to be signed in to an account, and sessions that use an API key can't start voice chat. It's also unavailable for teams that use a custom LLM gateway, enforce Private Inference or allow only first party models."
  - q: "Can abble answer Cursor's agent for me?"
    a: "No. abble lets you hold fn and dictate into Cursor's chat, editor and terminal, but it doesn't read or answer the prompts of Cursor's own agent. Its notch cards work with Claude Code only, including Claude Code running in Cursor's terminal."
---

Say you're in Cursor with an empty agent chat, and the change you want takes a paragraph to explain: which route, which client to reuse, where the limit should live. Typing all that is the slow part.

Cursor voice mode comes in two kinds, and both still work now that Cursor is called Grok Build. Dictation, first called Voice Mode, types your speech into the chat input: click the microphone, press Cmd+Shift+Space in the IDE, or hold Ctrl+M in the Agents Window. Voice chat is a live spoken call with the agent, and the agent talks back. For the editor and the terminal, you need macOS Dictation or a dictation app.

If you also run Claude Code, our guide to [talking to Claude Code with your voice](/blog/claude-code-voice) covers that side. I read Cursor's docs, changelog and blog, and Apple's Dictation guide, on 11 December 2026. abble is our Mac app, and I'll be clear about where it fits.

## Cursor is Grok Build now

SpaceX completed its purchase of Cursor in August 2026, according to Cursor's own blog. On 30 November 2026 it renamed the desktop app Grok Build, and the announcement says the IDE, your agent sessions and outside models work as before. One change for teams: from 7 December you tag @Build instead of @Cursor in Slack, GitHub, Linear, Jira and similar apps.

Cursor's docs now redirect to docs.grok.com. I still say Cursor because that's the name people search for, and the voice features and shortcuts haven't changed.

## Dictation, for speaking a prompt

Dictation types what you say into the agent's chat input and doesn't talk back.

1. Click into the agent's chat input.
2. Click the microphone icon, or press Cmd+Shift+Space in the IDE (Ctrl+Shift+Space on Windows and Linux) to toggle dictation. In the Agents Window, hold Ctrl+M while you talk.
3. Speak naturally, and say file and function names out loud.
4. Read the transcript, fix anything odd, then send.

The last two steps come straight from Cursor's docs.

Dictation arrived in Cursor 2.0 on 29 October 2025 as "Voice Mode", with custom submit keywords you could set to start the agent. Cursor 3.1, on 13 April 2026, switched to recording your whole clip and transcribing it in one batch, which the changelog says is more reliable and accurate. While you record, you see a waveform, a timer, and buttons to cancel or confirm.

The docs don't say where your audio is transcribed, which languages work, or if it works offline. They also describe dictation in the chat input only, not the editor or the terminal. Ask Cursor if that matters to you.

## Voice chat, when you want the agent to talk back

Voice chat arrived on 6 November 2026. It's a live call: you describe changes out loud, ask what the agent is doing, and hear progress as it works.

To start one, wait until the agent is idle and the chat input is empty, then click the waveform button labelled Start voice chat, next to Send and the dictation microphone. It has no keyboard shortcut. It works in the Agents Window, the IDE, on the web and in the iOS app.

Two agents share the call. A voice agent listens and talks, and hands coding work to the coding agent in the same chat, which keeps using the model you picked. The voice agent keeps talking while the work runs, so you can ask about diffs, check on runs, or search past messages and calls. The coding agent adds short spoken progress notes and a brief answer at the end.

You need to be signed in, because sessions that use an API key can't start voice chat, and you need to allow microphone access. It runs on Grok Voice, with voices including Ara, Eve, Leo, Rex and Sal. With Privacy Mode on it runs with zero data retention, and the docs name SpaceXAI as an authorised subprocessor.

Admins can switch it off, and it isn't available to teams that use a custom LLM gateway, enforce Private Inference or allow only first party models.

A call hangs up after about 10 minutes without you speaking, if the agent has no work in progress. Calls also have a daily limit, and the docs don't give the number. On iPhone you can start a call by saying "Hey Siri, call Grok Build", then mute or hang up from the Lock Screen or Dynamic Island.

## The editor, the terminal and the rest of your Mac

Apple says you can dictate anywhere you can type, which includes Cursor's chat input, a file in the editor and the integrated terminal. Click where you want the text, then press the Microphone key or your Dictation shortcut, or choose Start Dictation from the Edit menu.

It's free, and for many languages Apple processes it on the Mac. It stops by itself after 30 seconds without speech, which can catch you out when you pause to read code. Our guide to [using dictation on a Mac](/blog/how-to-use-dictation-on-mac) covers setup.

abble is the other route, and it's ours, so weigh this part with that in mind. You hold fn, talk and let go, and the text lands wherever your cursor is: the agent's chat, a code comment, a commit message, a pull request description or the integrated terminal. It works the same in every other app.

It uses Apple's speech engine on the Mac by default, so dictation works with no connection and your audio stays put. Cloud speech is optional and off until you turn it on. You can add the library and project names you use and set text replacements for code terms, so the spoken phrase "use effect" could type `useEffect`.

It's Mac only and needs macOS 26 or later on Apple silicon. The private beta opens on 18 January 2027 and the public launch is on 16 February 2027. abble costs $2.99, paid once, at our launch price. There's no subscription, and dictation is unlimited.

## If you run Claude Code inside Cursor

Many people run Claude Code in Cursor's integrated terminal. abble connects to Claude Code through its hooks, so while Claude works, its questions, permission requests and plans drop from the MacBook notch as cards over whatever app you're in. You answer with a click, or hold fn and say it: "go ahead", "use the second option", or a longer instruction.

Risky or destructive commands still need a click. Several requests queue up ("1 of 3") with a badge on the notch, and a "Claude finished" pill shows when it's done.

abble doesn't read or answer the prompts of Cursor's own agent today, or of Codex or other agents. Only Claude Code. For Cursor's agent, use its dictation or voice chat.

## An example prompt

This is an example, not a transcript. You click into the agent's chat, press Cmd+Shift+Space and say: "Add rate limiting to the login route. Use the existing Redis client in the cache folder, and keep the limit in config."

That's the goal first, then the context, and it names the route, the client and the folder so the agent can find the right code. Read it once before you send, since library names and paths are where any speech engine slips. And read any command before you let the agent run it.

Most people speak far faster than they type, and our post on [average typing speed vs speaking speed](/blog/average-typing-speed) has the numbers.

## Which one I'd use

|  | Cursor dictation | Cursor voice chat | macOS Dictation | abble |
|---|---|---|---|---|
| Where it works | Cursor's chat input | Agents Window, IDE, web, iOS | Any text field | Any text field on the Mac |
| Talks back | No | Yes | No | No |
| Answers agent prompts | No | A conversation with it | No | Claude Code's only, from the notch |
| Where audio goes | Not stated in the docs | Grok Voice, zero retention with Privacy Mode | On the Mac in many languages | On the Mac by default |
| Needs | Cursor | Sign in, not an API key | Nothing extra | macOS 26, Apple silicon |

If you only want to speak prompts to Cursor's agent, its own dictation is already there and costs nothing extra. If you'd rather talk things through and hear progress, try voice chat. If you want one key for the chat, the editor, the terminal and every other app, use macOS Dictation or a dictation app. Our roundup of [the best dictation software](/blog/best-dictation-software) compares them.

For the wider picture, see [voice coding in 2027](/blog/voice-coding). For Claude Code, start with [how to talk to Claude Code with your voice](/blog/claude-code-voice). And to hold fn and talk into Cursor on your Mac, [get early access to abble](/download).

## Sources

- [Grok Build docs: Voice chat](https://docs.grok.com/build/agents-window/agent/voice-chat) (cursor.com/docs/agent/voice-chat redirects here): voice chat start button, requirements, Grok Voice, Privacy Mode, admin controls, call limits, iOS. Checked 11 December 2026
- [Grok Build docs: Prompting agents](https://docs.grok.com/build/agents-window/agent/prompting): dictation from the microphone icon, Cmd+Shift+Space or Ctrl+Shift+Space, hold Ctrl+M, review before sending. Checked 11 December 2026
- [Grok Build docs: Keyboard shortcuts](https://docs.grok.com/build/agents-window/reference/keyboard-shortcuts): the "Toggle Voice Mode (dictation)" shortcut. Checked 11 December 2026
- [Cursor changelog: Voice Chat with Agents](https://cursor.com/changelog/voice-chat), [3.1](https://cursor.com/changelog/3-1) and [2.0](https://cursor.com/changelog/2-0): release dates, how voice chat differs from dictation, batch transcription and recording controls, Voice Mode and custom submit keywords. Checked 11 December 2026
- [Grok: Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build): rename date, unchanged core app, @Build tags from 7 December. Checked 11 December 2026
- [Cursor blog: Cursor is now a part of SpaceX](https://cursor.com/blog/joining-spacex): acquisition completed 14 August 2026. Checked 11 December 2026
- [Apple: Dictate messages and documents on Mac](https://support.apple.com/guide/mac-help/mh40584/mac): dictate anywhere you can type, how to start, the 30 second silence stop, processing on the Mac. Checked 11 December 2026
