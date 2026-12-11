---
slug: whisper-dictation
title: "Whisper dictation on a Mac, and why your whispers go missing"
seoTitle: "Whisper Dictation: Can You Dictate by Whispering on a Mac?"
description: "Whisper dictation works on a Mac with the right setup, at about 2 to 9% word error rate. Why whispers vanish, which mic to use, and how private it is."
keyword: "whisper dictation"
cluster: "silent"
date: "2026-12-11"
faqs:
  - q: "Can you use dictation while whispering?"
    a: "Yes. With the best cloud recognizers, normal whispers transcribe at about 2 to 9% word error rate. The usual failure is a voice detector dropping the whisper as silence, so use an app that records everything while you hold a key."
  - q: "Why does my dictation ignore me when I whisper?"
    a: "Most audio pipelines are tuned for voiced speech, so earbud firmware, macOS voice processing and the app's voice detector can each treat a whisper as silence and throw it away. In one benchmark, the same model went from 10.1% to 80.7% word error rate depending on that gate."
  - q: "Do AirPods pick up whispers?"
    a: "Not reliably. Users report whispers not coming through, likely because the AirPods' speech detection keys on vocal cord vibration, which whispers lack, though Apple hasn't confirmed this. Try a wired earbud mic or the MacBook's own mics instead."
  - q: "Is whispering private?"
    a: "Less than it feels. A normal whisper is still audible about a metre away, and quieter whispers haven't been benchmarked for accuracy. Private, nearly silent dictation is still an open problem."
---

Say it's late, someone is asleep in the next room, and you want to dictate a long reply on your Mac. You start dictation, whisper the whole thing, and get nothing back, as if you'd never spoken.

That's the most common way whisper dictation fails, and it usually isn't the recognizer's fault. The best recognizers transcribe normal whispers at about **2 to 9% word error rate**. Most setups throw the whisper away before any recognizer hears it. So yes, you can dictate by whispering on a Mac, once you know what's eating your words.

I looked at this as part of our research on [silent speech without new hardware](/blog/silent-speech), which asks if you can talk to AI agents on a Mac without being heard. abble is ours. I read the benchmarks and papers below, checked 11 December 2026. If you're new to dictation, start with [how to use dictation on a Mac](/blog/how-to-use-dictation-on-mac).

## How well whispered dictation works

The best evidence is a November 2026 benchmark of 13 live dictation setups on 107 whispering speakers ([arXiv 2611.16919](https://arxiv.org/abs/2611.16919)). Its best systems reached about 2 to 9% word error rate (WER) on normal whispers. The authors work at a dictation company, and their own whispered set is small, 16 clips from one speaker, so I read the exact numbers as a guide.

The finding I keep coming back to is that **whispers fail by disappearing, not by being misheard**. Some well known services dropped 26 to 32% of whispered words. The best dropped 3% or less.

One test in the paper shows how much this matters. The same Whisper model, hosted on a private server, was run three ways. When its voice detector only trimmed the audio, it scored 10.1% WER. When the detector threw out what it judged to be silence, it scored 51.4%. Behind a voice gate in the app, it scored 80.7%. Nothing about the model or the whispers changed. Only the gate did.

## The three gates a whisper has to pass

On a Mac, your whisper passes through three layers, and each was built for normal, voiced speech.

The first is your earbuds' firmware, which decides what counts as you talking. The second is macOS voice processing. Voice Isolation and automatic gain control are designed to clean up voices, and to them a whisper can look like noise. The third is the app's own voice detector. Many apps listen for speech to start and stop recording, or cut "silence" before sending audio to a server.

Any one of them can delete a whisper. The third is the easiest to fix: hold a key while you talk. Then the app can send every bit of audio between pressing and releasing the key, without guessing whether it was speech. That's how abble works. You hold fn while you talk and let go when you're done.

Take an example. You whisper "move the standup to Thursday" through AirPods into an app that waits for speech. The AirPods may decide you're silent. If they don't, macOS may treat the whisper as background noise. If it gets past both, the app's detector may still decide you never started. With a held key, at least the last of those can't happen.

## Which mic to whisper into

| Mic | Good | Bad |
| --- | --- | --- |
| AirPods | Closest to your mouth | Processed mono stream of roughly 24 kHz, call quality audio on the Mac, may gate out whispers |
| MacBook mics, voice processing off | Most control over the audio | Laptop distance, so a quiet whisper sits close to room noise |
| Wired earbud or headset mic | Close to the mouth, no Bluetooth processing | One more thing to plug in |

AirPods need a closer look. Their speech detection likely keys on vocal cord vibration, which a whisper doesn't have, and users report whispers not coming through. Apple hasn't confirmed it, so test your own pair. Apps also can't reach the AirPods' inward mic or speech accelerometer, so an app can't get silent input from them at all.

I'd start with the MacBook's own mics or a wired earbud, because those are the ones you can check and control.

## How to get better results

These are the changes I'd make, starting with the one that matters most.

1. Use an app that records while you hold a key, so no voice detector decides your whisper was silence. If dictation stops listening halfway through a sentence, that detector is usually why.
2. Whisper at a normal pace. Whispers lose the pitch that recognizers lean on, so clear consonants help more than volume.
3. Get closer to the mic, because every bit of distance costs you against room noise.
4. Add your own words. Names and jargon suffer most in whispers, and a custom vocabulary or text replacements help.
5. Check how your accent does. Open Whisper large-v3 scores 8.2% WER on whispers with a US accent but 19.0% with a Singapore accent ([arXiv 2509.23833](https://arxiv.org/abs/2509.23833)), so if yours isn't served well, try another engine.

## On your Mac or in the cloud?

Open models that run on your own machine lose far more to whispering than the best cloud services. Fine tuning fixes most of it: about 30 hours of paired whispered and normal speech took one Mandarin model from 18.93% to 4.53% character error rate. Until the models on your Mac are tuned like that, the best whisper accuracy usually comes from the cloud.

abble's default engine is Apple's speech engine on the Mac, which keeps your audio on your machine and works offline. Cloud speech is optional. For harder audio you can add your own Groq key, and a cloud accuracy mode on Pro is planned. We haven't measured Apple's engine on whispers yet. It's one of the open questions in our research.

## How private is a whisper?

Less than it feels. A normal whisper is still audible about a metre away. Whispers measure 55 to 60 dB SPL at 20 cm, against about 35 dBA of room noise (Higashikawa et al.). By my estimate, a whisper quiet enough to be private reaches an earbud mic only about 10 to 15 dB above room noise, and a laptop mic at or below it. Nobody has published accuracy at that level.

The best close range result so far, Sony CSL's SilentWhisper, reached 97.7% word accuracy on whispers you couldn't hear beyond 30 cm. It did that on a vocabulary of only 454 words.

So whispering is a good quiet mode today, but it isn't silent. For the silent end, [lip reading AI](/blog/lip-reading-ai) from a webcam is good enough for short replies, and a wave of radio sensing wearables promises more from 2027.

## What I'd do

If you want to dictate quietly now, whisper close to a mic you control, into an app you hold a key to talk to. Then check the result on your own voice and accent before you trust it with anything long.

Our own first experiment measures accuracy against whisper loudness: normal whispers, whispers inaudible at 1 m and whispers inaudible at 30 cm. We'll run them on AirPods Pro, the MacBook's mics with voice processing on and off, and a wired earbud, across several recognizers. If no common mic reaches about 10% WER at "inaudible at 1 m", the right feature is a whisper mode, not "silent dictation". The whole plan is in [silent speech without new hardware](/blog/silent-speech).

Meanwhile, you can [hold fn and dictate into any app](/download) with abble, from the beta on 18 January 2027.

## Sources

- [arXiv 2611.16919](https://arxiv.org/abs/2611.16919): live dictation benchmark on whispered speech (November 2026)
- [arXiv 2509.23833](https://arxiv.org/abs/2509.23833): whispered speech recognition by accent
- Higashikawa et al.: sound pressure levels of whispered speech
- Sony CSL, SilentWhisper: whisper recognition with a close microphone on a vocabulary of 454 words
