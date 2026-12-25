---
slug: lip-reading-ai
title: "How good is lip reading AI in 2027, really?"
seoTitle: "Lip Reading AI in 2027: How Accurate Is It, Really?"
description: "How accurate is lip reading AI? What the best open models score on real video, why silent mouthing is harder, and what a webcam app can do for you today."
keyword: "lip reading ai"
cluster: "silent"
date: "2026-12-11"
updated: "2026-12-14"
faqs:
  - q: "How accurate is lip reading AI?"
    a: "The best open model, FLARE-LLM from October 2026, scores 13.2% word error rate on clean, voiced TED clips and 34.3% on varied online video. Open source webcam apps report about 31% word error rate from lips alone."
  - q: "Can AI read lips when you mouth words silently?"
    a: "Nobody has measured it at sentence level. In tests with small vocabularies, models trained on voiced speech lost up to 8.5 points of accuracy on silent speech, because lips move less when you only mouth the words."
  - q: "Is there a lip reading app that works?"
    a: "For a small set of commands, yes: LipLearner recognized 25 commands from one example each on an iPhone. For free dictation, no app is accurate enough yet, and the open source Mac apps use model weights licensed only for noncommercial use."
  - q: "Can I use lip reading models in a commercial app?"
    a: "Usually not as they are. FLARE's weights are reported as CC BY-NC, which means noncommercial only, Auto-AVSR's as research only, and AV-HuBERT has a custom Meta licence. A commercial product needs licensed weights or its own training data."
---

Say Claude Code stops halfway through a change and asks whether to run the tests. You're in a quiet library, so you'd rather not say "yes" out loud. Could you mouth it at your webcam instead?

For a reply like that, possibly. Lip reading AI is good enough to recognize a short list of commands from a webcam, and **not good enough to replace typing**. The best open model gets about one word in seven wrong on clean video of people speaking aloud, and about one in three on everyday video.

I looked into this as part of our research on [silent speech without new hardware](/blog/silent-speech), which asks if you can talk to AI agents on a Mac without being heard. abble is ours, and none of this research has shipped. I read the papers, the open source apps' own numbers and the model licences, checked 11 December 2026.

## How accurate lip reading AI is today

| Model or app | Test | Word error rate |
| --- | --- | --- |
| FLARE-LLM (October 2026), best open model | Voiced TED clips, sound removed | 13.2% |
| FLARE-LLM | Varied online video | 34.3% |
| Open source webcam apps (Lipflow, silent-dictation, Chaplin) | Developers' own clips, lips only | About 31% |
| Personalized model (KAIST, AAAI 2025) | Before and after 5 minutes of the user's video | 47.3% to 43.4% |
| LipLearner | 25 commands, one example each, on an iPhone | F1 score 0.89 |

Word error rate (WER) counts the words a system gets wrong, adds or misses, as a share of what was said. For comparison, the best speech recognizers on clear audio sit in the low single digits. So even the best lip reading result is far behind ordinary dictation, and the number for silent use is likely worse.

## Why every benchmark flatters it

Every public lip reading benchmark uses people speaking aloud, with the sound taken away afterwards. A silent user does something different. When you only mouth words, your lips move less.

The best evidence comes from tests with small vocabularies. Models trained on voiced speech lost up to 8.5 points of accuracy on silent speech (Petridis et al.). Nobody has measured silent mouthing at sentence level. My estimate for silent mouthing on a laptop webcam is 30 to 50% WER, and I want to be clear that it's a guess, not a measurement.

A deeper limit sits underneath. Several sounds look identical on the lips: "p", "b" and "m" all close them the same way. Tacit, a company building silent speech headphones, argues the camera also misses the tongue, which carries information no model can recover from video.

## Where it already works

Give a lip reader a short list to pick from and the picture changes. LipLearner recognized 25 commands from a single example each, with an F1 score of 0.89, running on an iPhone ([arXiv 2302.05907](https://arxiv.org/abs/2302.05907)).

That's the shape of a lot of real work with AI agents. When a coding agent stops to ask something, the answer is usually one of a few options: "yes", "option two", "run the tests again", "stop". A lip reader that only has to choose among the answers on screen has a far easier job than one taking open dictation.

So I think of webcam lip reading as good enough for commands and not yet for dictation. It fits replies, not essays.

## What makes a lip reading app work better

Open source Mac apps already do the basic loop: hold a key, mouth a sentence, let go. One of them, silent-dictation, takes about 0.2 seconds per sentence on an M5 Max, or 0.6 seconds with language model rescoring. Reading through their results, I found the setup details mattered more than I expected.

Frame rate comes first. Models expect 25 frames per second. Another app, silent-speech, fed 16 fps video to its model as if it were 25 fps and scored 36.2% WER. Resampled properly, it scored 17.5%, about half the errors.

Face size is next. Faces under 100 pixels wide scored 54.8% WER, against 19.8% for faces above 120 pixels. If you try one of these apps, sit closer or crop tighter.

Then two details specific to the Mac. An app should crop the mouth from the raw camera feed itself rather than rely on Center Stage's framing, and whether it can switch Center Stage off for its own capture is unverified. The camera light can't be suppressed either. With hold to talk, I see that as a plus. The light becomes a clear signal that the app is reading your lips right now.

Training on your own face helps, but less than you'd hope. Five minutes of your own video took one model from 47.3% to 43.4% WER (KAIST, AAAI 2025).

## Lips and sound together

Lip reading does its best work alongside audio, in the conditions where audio fails. In loud babble noise, adding video to Whisper cut WER from 71.1% to 28.0%. On clean audio it changed nothing.

You don't need one giant model that handles audio and video together for that. A November 2026 preprint fed a lip reader's top guesses and a Whisper transcript to a language model, and cut noisy WER from 69.0% to 25.5% (Read My Lips).

Be careful about letting a language model freely "fix" what a lip reader produced, though. Constrained rescoring of the top 10 guesses helped, from 32.7% to 30.7% WER. Free rewriting made it worse, going from 17.5% to 20.5%. The output reads fluently either way, which is what makes the second kind of mistake hard to spot.

## Why most models can't go in a paid app

Most strong lip reading weights can't ship in a commercial product. FLARE's are reported as noncommercial. Auto-AVSR's are for research only, and AV-HuBERT comes with a custom Meta licence.

So a commercial lip reading feature needs licensed weights or its own training data. Nobody has published a dataset of silent mouthing recorded on laptop webcams, either. For whoever builds one, that's the cost of entry, and possibly a moat.

## What I'd do

If you're curious, try one of the open source apps. They're free and fun to play with, and their weights are for noncommercial use. Expect roughly a third of words wrong from lips alone, and more when you mouth silently.

For real work, today's quiet option is still your voice, kept low. Whispering into earbuds already transcribes at about 2 to 9% WER with the best recognizers. [Whisper dictation on a Mac](/blog/whisper-dictation) covers what works and what quietly drops your words.

Next, we'll test silent replies to real agent questions. That means 10 to 20 people mouthing answers to the questions Claude Code actually asks, with the agent's own options as the candidate list. My pass mark is the right first guess 95% of the time, on sets of about 10. The full plan is in [our silent speech research](/blog/silent-speech).

Until then, abble does the spoken version. You [talk to Claude Code](/blog/claude-code-voice) by holding fn, and answer its questions from the notch. You can [download it](/download). No account needed: use it free for 7 days, or buy it now for {price}, with a 7 day money back guarantee.

## Sources

- FLARE-LLM (October 2026): open visual speech recognition model, TED and online video results, licence
- [arXiv 2302.05907](https://arxiv.org/abs/2302.05907): LipLearner, lip commands learned from a few examples on a phone
- Petridis et al.: recognition from the lips alone of normal, whispered and silent speech
- KAIST, AAAI 2025: personalized lip reading with five minutes of user video
- Whisper-Flamingo: Whisper with video, in noisy conditions
- Read My Lips (November 2026 preprint): late fusion of lip reading guesses and Whisper
- silent-dictation and silent-speech: open source Mac lip reading apps, latency and frame rate results
- Lipflow and Chaplin: open source webcam lip reading apps (developers' own figures)
- Tacit: on what the camera misses
