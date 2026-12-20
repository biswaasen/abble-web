---
slug: how-to-use-dictation-on-mac
title: "How to use dictation on a Mac: the complete guide"
description: "How to turn on and use dictation on a Mac, step by step: the shortcut, punctuation commands, languages, privacy and the limits you will run into."
keyword: "how to use dictation on mac"
cluster: "mac"
date: "2026-12-11"
updated: "2026-12-20"
faqs:
  - q: "What is the keyboard shortcut for dictation on a Mac?"
    a: "Press the Microphone key in the top row if your Mac has one. If it doesn't, open System Settings > Keyboard > Dictation and look at the Shortcut menu. You can pick one from the list, such as pressing fn twice, or make your own, like Option-Z."
  - q: "Does Mac dictation work offline?"
    a: "For many languages, yes. Apple lists 48 languages and regions that macOS 27 can dictate on the Mac itself, once the speech model has downloaded. The text under Dictation in Keyboard settings tells you if your Mac handles it locally or needs a connection."
  - q: "Is there a time limit on Mac dictation?"
    a: "No. Apple says you can dictate text of any length. Dictation only stops by itself when it hears no speech for 30 seconds."
  - q: "How do I add punctuation when dictating on a Mac?"
    a: "Say the name of the mark, such as \"comma\", \"period\" or \"question mark\". In supported languages the Mac also adds commas, periods and question marks for you. You can turn that off with Auto-punctuation in Keyboard settings."
  - q: "Why is dictation not working on my Mac?"
    a: "Check that Dictation is on in Keyboard settings, that the right language and microphone are picked, and that you're using the right shortcut. If your language isn't processed on the Mac, you also need an internet connection."
---

Say you have a long reply to write and you'd rather say it than type it. Your Mac can already do that, for free, in any app.

To use dictation on a Mac, turn it on in **System Settings > Keyboard > Dictation**. Then click where you want the text, press the Microphone key or your Dictation shortcut (or choose Edit > Start Dictation), and talk. Press Esc or the shortcut again when you're done. For many languages, the whole thing runs on the Mac itself.

I'm building abble, a dictation app that turns speech into text on the Mac, with Apple's speech engine as its backup, so I wanted this guide to get the details right. Every step comes from Apple's own pages for macOS 27 and macOS Tahoe 26, checked on 11 December 2026. abble is ours, and it comes up at the end.

## Turn on Dictation

Dictation is off until you switch it on. You only do this once.

1. Open the Apple menu and choose System Settings.
2. Click Keyboard in the sidebar. You may need to scroll down.
3. Find Dictation and turn it on.
4. Click Enable when your Mac asks.
5. If it asks about improving Siri and Dictation, choose Share Audio Recordings or Not Now.

That last question decides whether Apple may store audio of what you dictate to improve the service. Not Now is fine, and you can change your mind later in Privacy and Security > Analytics and Improvements > Improve Siri and Dictation.

## Start and stop dictating

Click in any text field first: a note, an email, a chat box, a document. If your keyboard has a Microphone key in the top row, press it and let go. Don't hold it down, because holding it starts Siri instead.

You can also press your Dictation shortcut or choose Edit > Start Dictation from the menu bar. Wait until the cursor glows and pulses, or you hear the ready tone, then talk. To stop, press Esc, the Microphone key or your shortcut again.

You can talk for as long as you like, because Apple sets no length limit. But if Dictation hears no speech for **30 seconds**, it turns itself off. On a Mac with Apple silicon you can type while it listens; the cursor stops pulsing while you type and picks up again when you stop.

When Dictation isn't sure of a word, it underlines it in blue. Click the word to pick a different one, or fix it by typing or by saying it again.

## Find your dictation shortcut

[Apple's guide](https://support.apple.com/guide/mac-help/mh40584/mac) doesn't name one default shortcut for every Mac, so check yours. Go to System Settings > Keyboard > Dictation and click the Shortcut menu. You can pick one from the list, such as pressing the fn key twice, or choose Customize and press the keys you want. Apple's own example of a custom shortcut is Option-Z.

If your Mac has a Microphone key, it always works as a quick way to start, whatever shortcut you set.

Picking some shortcuts also changes another setting in Keyboard settings, called "Press fn key to" (or "Press Globe key to"). Choosing "Press fn key twice", for example, switches that setting to start Dictation. So if your fn or Globe key suddenly does something new, this is why.

## Punctuation, new lines and capitals by voice

In supported languages your Mac adds commas, periods and question marks on its own as you talk. If you'd rather say every mark yourself, turn off Auto-punctuation under Keyboard > Dictation. For anything else, say the name of what you want.

| Say | You get |
| --- | --- |
| "comma", "period" or "full stop", "question mark", "exclamation mark" | , . ? ! |
| "colon", "semicolon", "hyphen", "dash", "ellipsis" | That mark |
| "quote", then later "end quote" | Quotation marks around the words in between |
| "open parenthesis", then later "close parenthesis" | Brackets around the words in between |
| "new line" or "new paragraph" | Like pressing Return once, or twice |
| "caps on", then later "caps off" | The words in between in Title Case |
| "all caps" | The next word in capitals |
| "no space on", then later "no space off" | The words in between with no spaces |
| "numeral" | The next phrase as a number |
| "dollar sign", "euro sign", "percent sign", "at sign" | $ € % @ |
| "heart emoji", "car emoji" | The emoji, in some languages |

New lines and new paragraphs appear when you finish dictating, not while you're still talking, so don't stop because you can't see them yet. [Apple's full list of commands](https://support.apple.com/guide/mac-help/commands-for-dictating-text-on-mac-mh40695/mac) also covers maths signs, currency, copyright marks and a few emoticons.

On macOS 27, Apple Intelligence helps too. Dictation uses a model on the Mac to improve spelling, punctuation and capitalisation. Apple says that works in English on Macs with M3 or later and at least 12GB of unified memory. On older Macs, or in other languages, Dictation works the same as before.

What these commands can't do is edit by voice, like selecting a sentence and replacing it. For that, Apple points you to Voice Control, its feature for running the whole Mac by voice. While Voice Control is on, it takes over dictation, and the normal Dictation isn't available.

## Dictate in more than one language

Go to System Settings > Keyboard > Dictation, click Edit next to Languages, and tick each language and region you want. Untick one to remove it.

Dictation listens for one language at a time, so switch before you change languages. Click the small language label next to the cursor, or press the Globe key if your keyboard has one, and choose a language.

Coverage depends on which of Apple's lists your language is on. On 11 December 2026, [Apple's feature availability page for macOS 27](https://www.apple.com/macos/feature-availability/#dictation) listed 63 languages and regions for Dictation. Of those, 48 can be dictated on the Mac itself once a speech model has downloaded, and 33 get automatic punctuation.

Hindi (India), for example, is on the Dictation list but not the one dictated on the Mac. If your language is missing from that second list, expect Dictation to need an internet connection.

## Where your voice goes

To see where it goes, turn Dictation on and read the text under it in System Settings > Keyboard. It tells you if your general dictation, such as messages and notes, is processed on your Mac and not sent to Siri servers. Apple notes that dictating into a search box is a different case.

The other setting to know is Improve Siri and Dictation, in Privacy and Security > Analytics and Improvements. When it's on, Apple may store audio of your dictation and review a sample. When it's off, it doesn't. For Apple's own notes, click About Ask Siri, Dictation and Privacy at the bottom of Keyboard settings.

## If dictation isn't working

[Apple's troubleshooting page](https://support.apple.com/guide/mac-help/if-dictation-on-mac-doesnt-work-as-expected-mchlc480652b/mac) has a short checklist. Make sure Dictation is on, check the language and region (speaking English into a French setup gives odd results), and confirm your shortcut.

If no words appear, check the Microphone source menu in Keyboard > Dictation. Automatic picks the device you're most likely to use, which isn't always the one you want. If your Mac doesn't react to your voice, turn up the input volume in System Settings > Sound > Input, keep sleeves and hands off the microphone, and use a headset in a noisy or echoey room.

If your language needs a connection, check your internet. Our guide to [fixing Mac dictation that isn't working](/blog/mac-dictation-not-working) covers each fix in detail.

## Where Apple Dictation runs out

Apple Dictation is good, and it's free. It's also built for short bursts.

An example. Say you're answering a long email to a client called Priya about a product called Northwind. You press the shortcut, wait for the tone and start talking. Halfway through, you stop to work out the next point, and after 30 seconds of quiet, Dictation switches itself off.

You press the shortcut again and carry on. When you read it back, Priya and Northwind may come out wrong or carry a blue underline, and you fix them by hand. Apple's guide doesn't describe a way to teach Dictation your own words, so the next email starts from scratch.

It also listens in one language at a time, and Apple's guide doesn't mention removing "um" and "uh" or tidying what you said. You get your words as you said them, plus punctuation. None of this matters for a quick reply. It starts to matter when you dictate for a big part of your day.

## What I'd do

Start with Apple Dictation. It costs nothing, and you'll find out quickly whether its limits cost you time. If they do, look for a dictation app that fixes them: a key you hold while you talk, a word list for your names and jargon, text replacements, and dictation that still works offline.

That's what we built abble around. You hold fn, talk and let go, and the text lands in whatever app you're in. We chose holding a key on purpose: dictation lasts exactly as long as you hold it, so a pause to think never ends it. For longer ones, double-press fn to go hands-free, and double-press it again to stop.

abble turns your speech into text on the Mac with an on-device speech model, and falls back to Apple's speech engine built into macOS 26, so it works with no connection. It also shows Claude Code's questions as cards from the notch. It needs macOS 26 or later on Apple silicon. You can [download it](/download). It's {price} once, with a 7 day money back guarantee.

To compare first, our guide to [the best dictation software](/blog/best-dictation-software) covers free and paid picks for Mac and Windows, and [the best Wispr Flow alternatives](/blog/wispr-flow-alternatives) goes deeper on Mac apps. [Apple Dictation vs abble](/vs/apple-dictation) puts the two side by side, and if you write code, see [how to talk to Claude Code with your voice](/blog/claude-code-voice).

## Sources

- [Apple: Dictate messages and documents on Mac (macOS 27)](https://support.apple.com/guide/mac-help/mh40584/mac) and [the same guide for macOS Tahoe 26](https://support.apple.com/guide/mac-help/mh40584/26/mac/26), checked 11 December 2026
- [Apple: Commands for dictating text on Mac](https://support.apple.com/guide/mac-help/commands-for-dictating-text-on-mac-mh40695/mac) and [Dictation keyboard shortcut (glossary)](https://support.apple.com/guide/mac-help/aside/glose9f69f28/mac), checked 11 December 2026
- [Apple: If Dictation on Mac doesn't work as expected](https://support.apple.com/guide/mac-help/if-dictation-on-mac-doesnt-work-as-expected-mchlc480652b/mac), checked 11 December 2026
- [Apple: macOS feature availability (Dictation, on the Mac and automatic punctuation lists)](https://www.apple.com/macos/feature-availability/#dictation), checked 11 December 2026
