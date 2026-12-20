---
slug: mac-dictation-not-working
title: "Mac dictation not working? How to fix it"
description: "Mac dictation not working? The fixes in the order I'd try them: the Dictation setting, shortcut, microphone, language, Voice Control and Screen Time."
keyword: "dictation not working on mac"
cluster: "mac"
date: "2026-12-11"
updated: "2026-12-20"
faqs:
  - q: "Why did dictation suddenly stop working on my Mac?"
    a: "Usually a setting changed: a different shortcut, a different microphone after you connected headphones, or the wrong dictation language. Check each one in System Settings > Keyboard > Dictation. Also check Voice Control, because standard Dictation isn't available while it's on."
  - q: "Why does Mac dictation stop by itself?"
    a: "Apple says Dictation stops automatically when it hears no speech for 30 seconds. There's no length limit otherwise, so start it again and keep your pauses shorter than that."
  - q: "Why does the Microphone key open Siri instead of Dictation?"
    a: "You're holding the key down. Apple says to press and release the Microphone key to start Dictation, while pressing and holding it starts Siri."
  - q: "Does Mac dictation need an internet connection?"
    a: "Not for many languages. Apple lists 48 languages and regions that macOS 27 can dictate on the Mac itself once the speech model has downloaded, and other languages need a connection. The text under Dictation in Keyboard settings tells you which applies to you."
  - q: "Why can't I use Dictation on my work Mac?"
    a: "Your company may have turned it off. Apple's device management tools include one restriction that stops people using dictation on supervised Macs, and another that keeps dictation on the Mac only. Ask your IT team which one applies."
---

You press your dictation shortcut, start talking, and nothing appears. Or Siri opens instead.

If dictation is not working on your Mac, one of five settings is usually the cause. Dictation is off, the shortcut isn't what you think, the wrong microphone is picked, the language doesn't match what you're saying, or Voice Control has taken over. Work through the checks below in order, quickest first.

I'm building abble, a dictation app for the Mac (it's ours, and it comes up at the end). Every step here comes from Apple's macOS 27 support guides, which I checked on 11 December 2026, and links to the page behind it. If you're setting up Dictation for the first time, start with our [complete guide to dictation on a Mac](/blog/how-to-use-dictation-on-mac) instead.

## Find your problem fast

| What happens | Most likely cause | Go to |
| --- | --- | --- |
| Nothing happens when you press the shortcut | Dictation is off, or the shortcut is different | Steps 1 and 2 |
| Siri opens instead | You're holding the Microphone key | Step 2 |
| Dictation starts, but no words appear | Wrong microphone, or input volume too low | Step 3 |
| The words come out wrong | Wrong language or region | Step 4 |
| It works at home, not on a plane | Your language needs a connection | Step 5 |
| It stops after a pause | 30 seconds of silence | Step 6 |
| It won't start at all, even from the Edit menu | Voice Control, Screen Time or a work restriction | Steps 7 to 9 |

## 1. Check that Dictation is on

Dictation stays off until you switch it on. Choose Apple menu > System Settings, then click Keyboard in the sidebar (you may need to scroll down). Go to Dictation, turn it on, and click Enable if your Mac asks.

Now rule out the shortcut. Click in a text field and choose Edit > Start Dictation from the menu bar. If that works, Dictation is fine and your shortcut is the problem, so go to step 2. If it doesn't, skip to step 3.

## 2. Check the shortcut

Go to System Settings > Keyboard > Dictation and open the Shortcut menu to see what it's set to. Pick another from the list, or choose Customize and press your own keys.

Then check how you use the Microphone key. [Apple's guide](https://support.apple.com/guide/mac-help/mh40584/mac) says to press and release it to start Dictation. Press and hold it, and you get Siri instead, if Siri is on.

Next, the fn or Globe key. If your shortcut is "press fn twice", look at Press fn key to (or Press Globe key to) in Keyboard settings. It should say Start Dictation, which Apple describes as starting dictation when you press the key twice. The other choices are Change Input Source, Show Emoji and Symbols, and Do Nothing, and none of them start Dictation.

These two settings also move together. Apple notes that picking a Dictation shortcut can change the Press fn key to setting automatically, depending on your Mac. If you changed either one recently, check both.

## 3. Check the microphone

Check this first if Dictation starts but no words appear, and always after you connect headphones, a display or a new microphone.

In Keyboard > Dictation, open the Microphone source menu and pick the microphone you're actually using. Apple says Automatic listens to the device you're most likely to use, which may not be the one in front of you. Then go to System Settings > Sound > Input, select the same device, and drag the input volume slider up if your voice is quiet.

If your Mac has no microphone of its own, connect one. [Apple lists](https://support.apple.com/guide/mac-help/change-the-sound-input-settings-mchlp2567/mac) an external microphone or headset, your display's microphone if it has one, and your iPhone's microphone when you use it as a webcam.

Keep sleeves, hands and other objects away from the microphone, sit as you normally would, and speak clearly at a moderate volume. In a noisy or echoey room, use a headset microphone. If you're not sure the Mac hears you at all, Apple says the recording indicator in Control Center shows when the microphone is in use or was used recently.

## 4. Check the language and region

Dictation listens for one language at a time, and [Apple's troubleshooting list](https://support.apple.com/guide/mac-help/if-dictation-on-mac-doesnt-work-as-expected-mchlc480652b/mac) says both the language and the region should match what you're saying. In Keyboard > Dictation, click Edit next to Languages. Tick the language and region you speak, and untick the ones you don't use.

An example: you've set up English and Spanish, Spanish is selected, and you start talking in English. The words come out wrong, because Dictation is listening for Spanish, and it won't follow you if you switch language halfway through a sentence. Switch first, by clicking the language label next to the cursor or by pressing the Globe key if your keyboard has one.

## 5. Check if your language needs the internet

Not every language is processed on the Mac. On 11 December 2026, [Apple's macOS 27 feature availability page](https://www.apple.com/macos/feature-availability/#dictation) listed 63 languages and regions for Dictation, 48 with dictation on the device and 33 with automatic punctuation. Hindi (India), for example, is on the first list but not the second, so it needs a connection.

To see what applies to you, go to System Settings > Keyboard and read the text under Dictation. It says if your dictation is processed on your Mac or sent to Siri servers. If it needs the servers, check your connection in System Settings > Network.

Dictation on the device also needs a speech model download, so stay online for a while after you add a language.

## 6. Watch for long pauses

If Dictation works and then stops, it may not be broken. Apple says it stops automatically when it hears no speech for **30 seconds**, and otherwise sets no length limit. Start it again, or keep your thinking pauses short.

## 7. Turn off Voice Control

Voice Control, in System Settings > Accessibility > Voice Control, runs the whole Mac by voice. Apple says that while it's on, you dictate with Voice Control and standard macOS Dictation isn't available. If you turned it on to try it out, turn it off and your Dictation shortcut works again.

## 8. Check Screen Time

Screen Time can restrict Dictation, so check it on a child's Mac or a family account. Go to System Settings > Screen Time, and if you manage a Family Sharing group, choose the family member first. Click Content and Privacy, then Intelligence and Siri, and make sure Siri and Dictation is on in the Siri section.

On a child's account, ask the parent or guardian who manages Screen Time.

## 9. On a work Mac, ask IT

Companies can switch off Dictation on the Macs they manage. [Apple's device management guide](https://support.apple.com/guide/deployment/restrictions-for-mac-depba790e53/web) lists two restrictions that matter here. The first, Modify Dictation, is for supervised Macs, and Apple's description is short: "Users can't use dictation on their device."

The second, Force on-device-only dictation, covers Macs with Apple silicon. It stops dictated content from being sent to Siri servers, so with it on, expect any language that Apple only processes on its servers to stop working. If nothing above helps on a managed Mac, your IT team can tell you which applies.

## Still not working?

Two last steps aren't on Apple's checklist but are harmless: turn Dictation off and on again in Keyboard settings, then restart your Mac. If it still won't work, contact Apple Support.

## When it works, but not well enough

Some problems aren't faults. Apple Dictation stops after 30 seconds of silence and listens in one language at a time, and Apple's guide doesn't describe a way to teach it your names and jargon. Voice Control does have [a custom vocabulary of up to 1,000 terms](https://support.apple.com/guide/mac-help/use-a-custom-vocabulary-mchl3eb7b79a/mac), but it replaces standard Dictation while it's on.

My advice is to fix the settings first and give the free tool a fair run. If its limits still slow you down, a dictation app may suit you better.

We make one called abble. You hold fn to dictate into any app, and it listens for as long as you hold the key, however long you pause. Double-press fn and it keeps listening with your hands free. It turns speech into text on the Mac, with Apple's speech engine as a backup, so it works with no connection, and it keeps your own words and text replacements. It needs macOS 26 or later on Apple silicon.

You can [download it](/download) for {price} once, with a 7 day money back guarantee, or read our comparison of [when the free Apple Dictation is enough](/vs/apple-dictation). Coming from Dragon? See [what to use now that Dragon for Mac is gone](/blog/dragon-for-mac-alternatives). For everything else about Dictation itself, from voice commands to languages, see [how to use dictation on a Mac](/blog/how-to-use-dictation-on-mac).

## Sources

- [Apple: If Dictation on Mac doesn't work as expected](https://support.apple.com/guide/mac-help/if-dictation-on-mac-doesnt-work-as-expected-mchlc480652b/mac), the official checklist, and [Dictate messages and documents on Mac (macOS 27)](https://support.apple.com/guide/mac-help/mh40584/mac): turning Dictation on, the Microphone key and Siri, Microphone source, the 30 second rule, Voice Control replacing Dictation, and the shortcut changing the fn key setting. Checked 11 December 2026
- [Apple: Keyboard settings on Mac (macOS 27)](https://support.apple.com/guide/mac-help/keyboard-settings-kbdm162/27/mac/27) and [Change the sound input settings on Mac](https://support.apple.com/guide/mac-help/change-the-sound-input-settings-mchlp2567/mac): the "Press fn key to" options, input devices, input volume, supported microphones and the recording indicator. Checked 11 December 2026
- [Apple: macOS feature availability (Dictation)](https://www.apple.com/macos/feature-availability/#dictation): the 63, 48 and 33 language lists, and the speech model download. Checked 11 December 2026
- [Apple: Use Voice Control commands on Mac](https://support.apple.com/guide/mac-help/use-voice-control-commands-mh40719/mac) and [Use a custom vocabulary with Voice Control on Mac](https://support.apple.com/guide/mac-help/use-a-custom-vocabulary-mchl3eb7b79a/mac): where Voice Control lives, how it handles dictation, and the 1,000 term limit. Checked 11 December 2026
- [Apple: Change Intelligence and Siri settings in Screen Time on Mac](https://support.apple.com/guide/mac-help/change-intelligence-siri-settings-screen-mchl1885610b/mac) and [Device management restrictions for Mac computers](https://support.apple.com/guide/deployment/restrictions-for-mac-depba790e53/web): the Siri and Dictation restriction, and the Modify Dictation and Force on-device-only dictation restrictions. Checked 11 December 2026
