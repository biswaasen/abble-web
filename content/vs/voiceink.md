---
slug: voiceink
title: "abble vs VoiceInk"
description: "abble vs VoiceInk for Mac dictation: a $25 licence against $2.99, both paid once, plus offline speech, AI clean up, meetings, and where VoiceInk is better."
keyword: "voiceink"
cluster: "rivals"
date: "2026-12-11"
updated: "2026-12-14"
rival: "VoiceInk"
faqs:
  - q: "How much does VoiceInk cost?"
    a: "VoiceInk is paid once: $25 for one Mac, $39 for two, $49 for three and $159 for ten, each with lifetime updates. It offers a free trial of 7 days and a money back guarantee for 14 days. Prices are from VoiceInk's own site, checked 11 December 2026."
  - q: "Is VoiceInk open source?"
    a: "Yes. VoiceInk's code is on GitHub under the GNU General Public License v3.0, and you can build it yourself for free. The paid licence gets you the signed app, automatic updates and support."
  - q: "What version of macOS does VoiceInk need?"
    a: "macOS 15 or later. VoiceInk says local models work best on Apple silicon and recommends cloud transcription on Intel Macs, and its Apple Speech engine needs macOS 26. abble needs macOS 26 or later on Apple silicon."
  - q: "Does VoiceInk work offline?"
    a: "Yes, once you've downloaded a local model. To keep AI clean up offline as well, VoiceInk's docs say to use VoiceInk Refine or Ollama on your Mac, or no AI at all."
  - q: "Can VoiceInk record meetings?"
    a: "VoiceInk says it's built for live dictation, with basic audio file transcription, and points to other tools for meetings. abble records meetings when you press fn twice, with no bot joining the call."
---

VoiceInk and abble both put your words wherever your cursor is on a Mac, and both can do it with no internet. Where they split is how much you pay and what else the app does.

VoiceInk is paid once, from $25, and it's open source, with a wide choice of speech models and AI clean up today. It needs macOS 15 or later. abble is paid once too, at **$2.99**, needs macOS 26 on Apple silicon, and adds meeting recording and Claude Code cards in the notch.

We make abble, so this is written by us, about a rival, and I say plainly where VoiceInk is better. Every VoiceInk fact below comes from its own site, docs or GitHub, checked 11 December 2026. For more apps, see our guide to [the best Wispr Flow alternatives for Mac](/blog/wispr-flow-alternatives).

## abble and VoiceInk side by side

| | abble | VoiceInk |
| --- | --- | --- |
| Price | [$2.99, paid once](/pricing) | Paid once: $25 (1 Mac), $39 (2), $49 (3), $159 (10) |
| Free option | 14 free days. Then $2.99 once, refunded if your post about abble on X reaches 2,990 views | Trial of 7 days, or build it from source |
| How you dictate | Hold fn, talk, let go | Your shortcut: push to talk, toggle, hybrid or double tap; fn works alone |
| Speech engine | Whisper in abble's cloud, run by Groq, or Apple's engine on the Mac offline | Parakeet, Whisper, Nemotron, Cohere Transcribe, SenseVoice, Apple Speech, or cloud providers |
| Works offline | Yes, with Apple's engine | Yes, with a local model |
| AI clean up of filler words | Planned | Yes, in the cloud or on the Mac with VoiceInk Refine |
| Your own words | Custom words and text replacements | Personal dictionary, word replacements and Auto Learn |
| Meetings | Press fn twice; no bot; transcript stays on the Mac | Not a meeting tool, it says |
| Audio file transcription | No | Yes |
| Claude Code | Questions, permission requests and plans as cards in the notch | No Claude Code cards described |
| Platforms | macOS 26 on Apple silicon only | macOS 15 or later, plus a separate iPhone and iPad app |
| Available today | Yes, free for 14 days | Yes |

## What they have in common

Both work in any app: Slack, Gmail, Notion, a code editor. Both let you hold a key to talk, and VoiceInk's [shortcut docs](https://tryvoiceink.com/docs/shortcuts) say you can use fn on its own, so the feel can be close. Both let you teach them names and jargon, and both keep a history of what you dictated on your Mac.

They can even share an engine. Apple's speech engine on the Mac is abble's offline fallback, and VoiceInk offers it as "Apple Speech" on macOS 26. Both can also send your audio to the cloud: abble does it for dictation when you're online, and VoiceInk does it if you pick a cloud provider.

## Paying once, at two prices

VoiceInk's [pricing page](https://tryvoiceink.com/pricing) lists four licences, each paid once: Solo at $25 for one Mac, Personal at $39 for two, Extended at $49 for three, and Startup at $159 for ten. All include lifetime updates and a money back guarantee for 14 days, and you get a free trial of 7 days first. The code is public, so you can also build VoiceInk yourself for free, while the paid licence adds the signed app, automatic updates and support.

abble is $2.99, paid once, at our launch price. That covers unlimited dictation, unlimited meeting recordings and Claude Code in the notch, with no subscription and nothing extra to buy. There's no free plan, but you get 14 free days, and if your post about abble on X reaches 2,990 views, send us the link at hello@abble.si and we refund the $2.99.

As an example, take one Mac over three years. VoiceInk Solo costs $25 once, with lifetime updates. abble costs $2.99 once, so it's still $2.99 by year three. Both are paid once, and abble is the cheaper of the two. VoiceInk's case rests on what you get for the difference: open source code, AI clean up today and a wide choice of models.

## Offline use and privacy

VoiceInk's [local models docs](https://tryvoiceink.com/docs/local-models) say local models transcribe on your Mac, your audio never leaves it, and they work offline. You download a model first, though Apple Speech has nothing to download. Its [privacy page](https://tryvoiceink.com/docs/privacy-and-data) spells out what goes out. Cloud transcription sends your audio to that provider, and cloud AI enhancement sends your text, your vocabulary and any context a prompt uses. To keep everything local, it says to use a local model, VoiceInk Refine or Ollama (or no AI), and local Auto Learn. Screen access is optional, and screen text is shared only when a prompt asks for it.

abble sends your dictation audio to its cloud, where Whisper large-v3-turbo, run by Groq, turns it into text, and abble doesn't keep the audio. Only your own vocabulary list and learned words go with it, never text from your screen. When you're offline, abble falls back to Apple's engine on the Mac, so dictation still works. Your dictation history stays on the Mac.

So VoiceInk can keep your voice on your Mac all the time, with a local model. abble does that for meetings, and for dictation only when you're offline. For other apps that work with no connection, see our guide to [offline speech to text on a Mac](/blog/offline-speech-to-text).

## Meetings and Claude Code

This is where the two apps differ most.

Press fn twice and abble records the Mac's audio. No bot joins the call, and the transcript stays on your Mac. Always get everyone's consent before you record. VoiceInk's [own summary](https://tryvoiceink.com/llms.txt) says it's built for live dictation, with basic audio file transcription, and suggests another tool for meetings. Its [file transcription](https://tryvoiceink.com/docs/transcribe-audio-files) is useful, though, and takes WAV, MP3, M4A, MP4, MOV and more.

When Claude Code asks a question, needs permission to run a command, or proposes a plan, abble drops a card from the notch. You answer with a click or by holding fn and speaking, and risky commands still need a click. Our guide to [talking to Claude Code with your voice](/blog/claude-code-voice) shows how it works. VoiceInk takes a different angle. It can run AI clean up through command line tools you already have, such as Claude, Codex or Copilot, and its Custom Commands send your text to a shell command. We found no Claude Code cards in its docs.

## Where VoiceInk is better

VoiceInk is a strong app, and it's ahead in several places.

You pay once, $25 for one Mac with lifetime updates. It's open source, with the code on [GitHub](https://github.com/Beingpax/VoiceInk) under GPL v3, so you can read it, audit it or build it yourself. And it cleans up text today: it removes filler words and repetition, structures longer notes, formats emails, and rewrites selected text from a spoken instruction. [VoiceInk Refine](https://tryvoiceink.com/docs/voiceink-refine) does that on the Mac with no API key or internet, on Apple silicon with 8 GB of memory.

It gives you more control, with the models in the table plus your own custom models, and modes that switch model, prompt and output by app, website or spoken trigger.

It reaches more machines, too. It runs on macOS 15 or later, including Intel Macs, where it recommends cloud transcription, and it sells a separate app for iOS and iPadOS 17 or later. abble needs macOS 26 on Apple silicon and is Mac only. VoiceInk also transcribes recordings, which abble doesn't.

## Where abble is better

It costs less. Both are paid once, and abble's $2.99 is below VoiceInk's $25 for one Mac. You can also get the $2.99 back: post about abble on X, and if the post reaches 2,990 views, we refund it.

Meetings are built in, with no bot in the call and the transcript kept on your Mac, and Claude Code's questions reach you in the notch. You also have fewer choices to make. There's no model to pick, and dictation switches to the Mac on its own when you're offline.

## Which one I'd pick

Pick VoiceInk if you like open source, want AI clean up now (even offline), want to pick your own models, use an older or Intel Mac, or want an iPhone app too.

Pick abble if you're on a recent Apple silicon Mac, want dictation and meeting transcripts without a bot in one app, use Claude Code, or want the lowest price you can pay once.

See [abble's pricing](/pricing), or [download abble](/download) now and use it free for 14 days. If neither fits, our [full list of Wispr Flow alternatives](/blog/wispr-flow-alternatives) has more.

## Sources

Every page below was checked on 11 December 2026.

- [VoiceInk pricing](https://tryvoiceink.com/pricing), [home page](https://tryvoiceink.com/) and [product summary (llms.txt)](https://tryvoiceink.com/llms.txt)
- [VoiceInk docs: installation](https://tryvoiceink.com/docs/installation), [local models](https://tryvoiceink.com/docs/local-models) and [privacy and data](https://tryvoiceink.com/docs/privacy-and-data)
- [VoiceInk docs: VoiceInk Refine](https://tryvoiceink.com/docs/voiceink-refine), [shortcuts](https://tryvoiceink.com/docs/shortcuts) and [transcribe audio files](https://tryvoiceink.com/docs/transcribe-audio-files)
- [VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)
