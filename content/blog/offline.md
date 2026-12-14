---
slug: offline-speech-to-text
title: "Offline speech to text on a Mac: what works with no internet"
description: "Which Mac speech to text tools work offline, from Apple Dictation to abble, Superwhisper and VoiceInk, what to set up first, and how to test it."
keyword: "offline speech to text"
cluster: "apps"
date: "2026-12-11"
updated: "2026-12-14"
faqs:
  - q: "Can a Mac do speech to text without the internet?"
    a: "Yes. Apple Dictation runs on the Mac for 48 languages and regions in macOS 27, once its speech model has downloaded. Apps like abble, Superwhisper, VoiceInk, MacWhisper and Spokenly can also turn speech into text on the Mac with no connection."
  - q: "Does Wispr Flow work offline?"
    a: "No. Wispr Flow's own help centre says transcription needs an internet connection, because dictation is transcribed in the cloud."
  - q: "How do I know if Mac dictation is processed on my Mac?"
    a: "Turn Dictation on, open System Settings, choose Keyboard and read the text under Dictation. It tells you if your dictation is processed on your Mac. If your language isn't on Apple's list for dictation on the device, it needs a connection."
  - q: "What is the best free offline speech to text app for Mac?"
    a: "Apple Dictation is free and comes with every Mac. For an app, Superwhisper's free plan includes unlimited dictation with local Whisper models, and Spokenly's free plan includes unlimited transcription on the device. abble isn't free, but for $2.99 a month, after 7 free days, it falls back to Apple's speech engine on the Mac when you're offline."
  - q: "Can AI clean-up of filler words work offline?"
    a: "Sometimes. VoiceInk Refine runs on the Mac with no API key or internet, on Apple silicon with at least 8 GB of memory. Superwhisper's AI formatting works offline only with its local S1-mini model in Message or Mail mode, and abble's AI clean up is planned."
---

Say you're on a train with no signal and want to talk a quick note into your Mac. Whether that works has nothing to do with your microphone. It depends on where the speech model runs.

Yes, offline speech to text works on a Mac. **Apple's Dictation runs on the Mac for 48 languages and regions in macOS 27**, and abble, Superwhisper, VoiceInk, MacWhisper and Spokenly can turn your voice into text with the Wi-Fi off. Wispr Flow and Word's Dictate can't, because both vendors say they need a connection. For a wider comparison, online and off, see [the best dictation software](/blog/best-dictation-software).

I'm building abble, one of the apps here, so keep that in mind when you reach its section. We checked every claim on the vendor's own pages on 11 December 2026.

## What works with no connection

| Tool | Offline? | What to know | Price |
| --- | --- | --- | --- |
| Apple Dictation | Yes, for 48 of 63 languages and regions | A speech model downloads first | Free |
| abble (ours) | Yes, with Apple's speech engine | Uses its cloud when online, the Mac when offline | $2.99 a month |
| Superwhisper | With a local model | Setup starts you on cloud models | Free; Pro from $8.49 a month |
| VoiceInk | With a local model | Download a model, or use Apple Speech on macOS 26 | $25 once for one Mac |
| MacWhisper | Yes | Built for transcribing files | Free; Pro €64 once |
| Spokenly | Yes, on the free plan | Whisper and Parakeet models | Free; Local+ $39 once |
| Wispr Flow | No | Its help centre says it needs a connection | Free with a weekly limit; Pro $15 a month |
| Word Dictate | No | Needs Microsoft 365 and a reliable connection | With Microsoft 365 |
| Aqua Voice | Not stated | No offline mode described | Free to start; Pro $10 a month yearly |

## Why it matters even off a plane

Planes are the obvious case, but hotel Wi-Fi, trains and strict company VPNs let you down too. Privacy is the other reason. When the model runs on your Mac, your audio never leaves it. For client notes, health details or unreleased code, that often settles it.

## Apple Dictation is the place to start

It's already on your Mac. Open System Settings, choose Keyboard and turn on Dictation, then press the Microphone key or your shortcut and talk.

[Apple's feature page](https://www.apple.com/macos/feature-availability/#dictation) for macOS 27 listed 63 languages and regions for Dictation, and 48 with dictation on the device, which needs a speech model download. Hindi (India), for example, is on the Dictation list but not on the list for the device, so it needs a connection.

To check your own Mac, go back to Keyboard in System Settings and read the text under Dictation. [Apple says](https://support.apple.com/guide/mac-help/mh40584/mac) it tells you if your general dictation, such as messages and notes, is processed on your Mac. Dictating into a search box is a different case.

It has limits. Dictation stops after 30 seconds of silence, listens for one language at a time, and Apple's guide doesn't describe a custom word list. Our guide on [how to use dictation on a Mac](/blog/how-to-use-dictation-on-mac) covers setup in full.

## abble falls back to the Mac offline

You hold fn, talk and let go, and the text is pasted into whatever app you're in. Online, your dictation goes to abble's cloud, where Whisper large-v3-turbo, run by Groq, turns it into text. When the Mac is offline, abble switches to Apple's speech engine on the Mac, so dictation still works.

abble doesn't keep the audio it sends to the cloud, and only your own vocabulary list and learned words go with it, never text from your screen. The cloud speech is part of abble's one monthly plan, which includes 60 hours of dictation a month.

Meetings stay local. Press fn twice and abble records the Mac's audio, no bot joins the call, and the transcript stays on your Mac, along with your dictation history. abble needs macOS 26 or later on Apple silicon, and AI clean up of filler words is planned. You can [download abble](/download) now and use it free for 7 days.

## Superwhisper and VoiceInk need a local model

Superwhisper's free plan gives unlimited dictation with local Whisper models, and Superwhisper says nothing you dictate on that plan leaves your device. Its [docs](https://superwhisper.com/docs/get-started/introduction) say local voice models transcribe without a connection.

Two things need setting up. Its [quickstart](https://superwhisper.com/docs/get-started/quickstart) creates your first mode with cloud models, so choose a local model if offline is the point. And AI formatting works offline only with its local S1-mini model in Message or Mail mode, while other AI processing needs the internet. Its [pricing page](https://superwhisper.com/pricing) adds that offline models run really well only on Apple silicon Macs. Pro is $8.49 a month, $84.99 a year or $249.99 once. More in [abble vs Superwhisper](/vs/superwhisper).

VoiceInk's [docs](https://tryvoiceink.com/docs/local-models) say its local models transcribe on your Mac, your audio never leaves it, and they work offline. You pick from Parakeet (it suggests Parakeet Ultra for English), Whisper, Nemotron, Cohere Transcribe, SenseVoice, or Apple Speech, which needs macOS 26 and has nothing to download.

Cleaning up text is where VoiceInk can go online. Its [privacy page](https://tryvoiceink.com/docs/privacy-and-data) says AI enhancement sends your transcript to the provider you choose. To stay local, use VoiceInk Refine or Ollama on your Mac. [Refine Mini](https://tryvoiceink.com/docs/voiceink-refine) needs Apple silicon, 8 GB of memory and a download of about 445 MB, and VoiceInk says it needs no API key or internet. VoiceInk needs macOS 15 or later and recommends cloud transcription on Intel Macs, so offline use is best on Apple silicon. See [abble vs VoiceInk](/vs/voiceink).

## MacWhisper and Spokenly

[MacWhisper](/vs/macwhisper) is built for transcribing audio and video files. Drop in an interview or lecture and you get a transcript with timestamps, and [its site](https://www.macwhisper.com/) says all transcription runs on your device. It does dictation across the system too, and Pro is €64, paid once.

Spokenly's free plan gives unlimited transcription on the device with Whisper and Parakeet models, and it works offline. The Mac app needs macOS 13.3 or later and runs on Intel, though some newer features need Apple silicon.

## What needs a connection

Wispr Flow is the clearest case. [Its help centre](https://docs.wisprflow.ai/articles/2772472373-what-is-flow) says transcription requires an internet connection, and that dictation is transcribed in the cloud. It's a good app with strong clean up, but it won't type on a plane. More in [abble vs Wispr Flow](/vs/wispr-flow).

Microsoft says Word's Dictate needs a Microsoft 365 subscription and a reliable internet connection. Google says your browser runs the speech to text step in Google Docs voice typing and decides how your speech is processed, so don't count on it offline. Aqua Voice describes no offline mode, so plan on a connection.

On Windows, voice typing needs a connection, but voice access on Windows 11 works without one after a download. Our guide to [voice to text apps for Mac, iPhone and Windows](/blog/voice-to-text-app) covers other devices.

## How to test it before you need it

An app can transcribe offline and still send something out, usually through text clean up or a cloud model you picked once and forgot. Superwhisper and VoiceInk let you mix local and cloud models, and abble uses its cloud whenever you're online. So test at your desk, not on the flight.

1. While you're online, turn on Apple Dictation and let its model download, or download a local model in your app.
2. In Superwhisper or VoiceInk, make sure the active mode uses a local model and that AI clean up is off or local.
3. Turn off Wi-Fi from the menu bar, and unplug any Ethernet cable.
4. Open Notes or TextEdit and dictate two or three sentences with a name or term you use often.
5. Try every feature you rely on, such as clean up, modes and meeting recording. Anything that fails needs a connection.
6. Turn Wi-Fi back on.

## What I'd do

For short notes in a supported language, use Apple Dictation. For a free app with more control, use Superwhisper or Spokenly with a local model. To pay once, pick VoiceInk, which can also clean up text on the Mac with Refine. For recordings, use MacWhisper.

If you want dictation that keeps working offline and meeting transcripts that stay on a recent Apple silicon Mac, for $2.99 a month, that's why I built abble. You can [download it](/download) now and use it free for 7 days. For price, platforms and clean up across every major app, see [the best dictation software](/blog/best-dictation-software).

## Sources

Every page below was checked on 11 December 2026.

- [Apple: Dictate messages and documents on Mac](https://support.apple.com/guide/mac-help/mh40584/mac) and [macOS feature availability (Dictation)](https://www.apple.com/macos/feature-availability/#dictation)
- [Wispr Flow help: What is Wispr Flow?](https://docs.wisprflow.ai/articles/2772472373-what-is-flow), [accuracy and known limitations](https://docs.wisprflow.ai/articles/4048537120-what-to-expect-from-flow-accuracy-and-known-limitations) and [Wispr Flow pricing](https://wisprflow.ai/pricing)
- [Superwhisper docs: introduction](https://superwhisper.com/docs/get-started/introduction), [quickstart](https://superwhisper.com/docs/get-started/quickstart), [plans and pricing](https://superwhisper.com/docs/billing/plans) and [pricing page](https://superwhisper.com/pricing)
- [VoiceInk docs: local models](https://tryvoiceink.com/docs/local-models), [privacy and data](https://tryvoiceink.com/docs/privacy-and-data), [VoiceInk Refine](https://tryvoiceink.com/docs/voiceink-refine), [installation](https://tryvoiceink.com/docs/installation) and [VoiceInk pricing](https://tryvoiceink.com/pricing)
- [MacWhisper home page](https://www.macwhisper.com/), [Spokenly pricing](https://spokenly.app/pricing), [Spokenly home page](https://spokenly.app/) and [Aqua Voice pricing](https://aquavoice.com/pricing)
- [Microsoft: Dictate your documents in Word](https://support.microsoft.com/en-us/office/dictate-your-documents-in-word-3876e05f-3fcc-418f-b8ab-db7ce0d11d3c), [Use voice typing to talk instead of type on your PC](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f), [Use voice access to control your PC and author text with your voice](https://support.microsoft.com/en-us/accessibility/windows/voice-access/use-voice-access-to-control-your-pc-author-text-with-your-voice) and [Google: Type and edit with your voice (Google Docs)](https://support.google.com/docs/answer/4492226)
