---
slug: silent-speech
title: "What a Mac can do for silent speech without new hardware"
seoTitle: "Silent Speech Without New Hardware: What a Mac Can Do Today"
description: "Can you talk to AI agents on a Mac without being heard, using only its mics and webcam? What research says on whispering, lip reading and new wearables."
keyword: "silent speech"
cluster: "silent"
date: "2026-12-11"
updated: "2026-12-15"
featured: true
faqs:
  - q: "Can you dictate silently on a Mac today?"
    a: "Quietly, yes. Silently, not yet. Whispering into ordinary earbuds already transcribes at about 2 to 9% word error rate with the best cloud recognizers, while webcam lip reading is good enough for short replies chosen from a few options but not for open dictation."
  - q: "How accurate is whispered speech recognition?"
    a: "A November 2026 benchmark of 13 live dictation setups on 107 whispering speakers found the best systems at about 2 to 9% word error rate. Most failures came from whispers being dropped as silence, not misheard."
  - q: "Is lip reading AI good enough for dictation?"
    a: "Not for open dictation. The best open model scores 13.2% word error rate on clean TED clips and 34.3% on varied online video, and those clips show people speaking aloud. Silent mouthing has never been measured at sentence level and is likely worse."
  - q: "What are Tacit, Telepath and Subvocal?"
    a: "They're wearables that read the lips, tongue and jaw with radio sensors, built for prompting AI agents in shared spaces. None ships before 2027, and none publishes accuracy on open vocabulary."
  - q: "Is abble building silent speech?"
    a: "We're researching it, in software, on the mics and camera a Mac already has. Nothing here has shipped. The first experiment measures how accuracy falls as a whisper gets quieter."
---

This month, three companies announced silent speech wearables for talking to AI agents without a sound. Tacit, Telepath and Subvocal read your lips, tongue and jaw with radio sensors. They all pitch the same scene: a train, an agent waiting on you, and nobody hearing your answer.

I'm building abble, an app for [talking to your agents](/blog/claude-code-voice) from the fn key on a Mac. So I had to ask: do you need new hardware for this, or can a Mac manage with the mics and webcam it already has?

Quietly, yes. Silently, not yet. Whispering into ordinary earbuds transcribes at about **2 to 9% word error rate** (WER) with the best cloud recognizers. Webcam lip reading can handle short replies to an agent, not open dictation.

I read the papers, preprints and launch announcements, checked 11 December 2026. abble is ours, and this is research. Nothing here has shipped.

## Whispering works until something throws it away

The 2 to 9% comes from a November 2026 benchmark of 13 live dictation setups on 107 whispering speakers, on normal whispers ([arXiv 2611.16919](https://arxiv.org/abs/2611.16919)). I treat it as a guide, since the authors work at a dictation company and their own whispered set is 16 clips from one speaker.

What surprised me was how whispers fail. They mostly aren't misheard. They vanish. Qwen, Zoom and AssemblyAI dropped 26 to 32% of whispered words, while the best systems dropped 3% or less.

The same Whisper model, on a private server, scored 10.1% WER when its voice detector only trimmed the audio. It scored 51.4% when the detector discarded what it judged to be silence, and 80.7% behind a voice gate in the app.

On a Mac, a whisper passes three gates tuned for voiced speech: the earbuds' firmware, macOS voice processing (Voice Isolation and automatic gain control), and the app's or vendor's detector for when you start and stop talking. Holding a key removes the last one. In abble you hold fn, so everything between press and release gets transcribed. I chose that for dictation, and it matters more for whispers.

## How quiet is private?

A normal whisper is still audible about 1 m away, so the next desk can follow along. Does a whisper quiet enough to keep private still transcribe?

Nobody has measured it. Whispers measure 55 to 60 dB SPL at 20 cm, against about 35 dBA of room noise (Higashikawa et al.). By my estimate, a private whisper reaches an earbud mic only about 10 to 15 dB above room noise, and a laptop mic at or below it. Sony CSL's SilentWhisper reached 97.7% word accuracy on whispers you couldn't hear beyond 30 cm, but on a vocabulary of only 454 words.

Accent and model matter too. Open Whisper large-v3 scores 8.2% WER on whispers with a US accent and 19.0% with a Singapore accent ([arXiv 2509.23833](https://arxiv.org/abs/2509.23833)). Open models on your own machine lose far more to whispering than the best cloud ones, though fine tuning on about 30 hours of paired whispered and normal speech took one Mandarin model from 18.93% to 4.53% character error rate.

Then the mic. AirPods sit closest, but apps get only a processed mono stream of roughly 24 kHz, and using their mic drops the Mac to phone call quality. Users report whispers not coming through, likely because the speech detector keys on vocal cord vibration, which whispers lack; Apple hasn't confirmed it. Apps can't reach the inward mic or speech accelerometer, so silent earbud input is Apple's to ship. The MacBook's mics, with voice processing off, are what an app controls, at laptop distance. More in [whisper dictation on a Mac](/blog/whisper-dictation).

## Lip reading can handle replies

The best open model, FLARE-LLM from October 2026, gets 13.2% WER on TED clips and 34.3% on varied online video. Like every lip reading benchmark, both use voiced speech with the sound removed. Silent mouthing has never been measured at sentence level.

It's probably worse. In small vocabulary tests, models trained on voiced speech lost up to 8.5 points of accuracy on silent speech (Petridis et al.), because lips move less when you only mouth words. Tacit argues the camera also misses the tongue. My guess for silent mouthing on a laptop webcam is 30 to 50% WER, and nobody has measured it.

Closed choices are easier. LipLearner recognized 25 commands from one example each, with an F1 score of 0.89, on an iPhone ([arXiv 2302.05907](https://arxiv.org/abs/2302.05907)). Say Claude Code stops to ask how to proceed, and you answer "option two" or "run the tests again". Picking from the answers on screen is far easier, and that's what answering a coding agent looks like.

Training on your own face helps open vocabulary a little: five minutes of a user's video cut WER from 47.3% to 43.4% (KAIST, AAAI 2025). Licensing hurts more. FLARE's weights are reported as noncommercial, Auto-AVSR's as research only, and AV-HuBERT has a custom Meta licence, so a paid feature needs licensed weights or its own data. No public dataset of silent mouthing on laptop webcams exists either: a cost, and maybe a moat. More in [how good lip reading AI really is](/blog/lip-reading-ai).

## Lips help most where audio fails

A private whisper is a weak signal, a lot like speech buried in noise, and that's where video helps. In loud babble, with the voice 5 dB below the noise, adding video to Whisper cut WER from 71.1% to 28.0%. On clean audio it changed nothing (Whisper-Flamingo).

You don't need one joint model for that. A November 2026 preprint fed a lip reader's top guesses and a Whisper transcript to a language model, and cut noisy WER from 69.0% to 25.5% (Read My Lips).

Letting a language model freely fix the result is riskier. Correction from text alone broke 13 to 32% of already correct transcripts, against 1 to 3% when the corrector could hear the audio ([arXiv 2610.30385](https://arxiv.org/abs/2610.30385), a preprint). For lip reading, constrained rescoring of the top 10 guesses helped (32.7% to 30.7% WER), and free rewriting hurt (17.5% to 20.5%).

No published work uses the agent conversation as context for recognition. For an app between you and your agents, that's open ground, with two rules. Approvals and destructive commands need a higher bar, because a fluent wrong instruction costs more than a visible typo. And success means the agent acts the same when the transcript is replayed.

## The hardware coming in 2027

Tacit, Telepath and Subvocal all started on skin electrodes (EMG) and moved to radio. None ships before 2027 or publishes accuracy on open vocabulary. From their announcements:

| Player | Sensor and form | Price and timing | Published accuracy |
| --- | --- | --- | --- |
| Tacit | Radio in headphone earcups | $499, US, fall 2027, pending FCC approval | Not open vocabulary: 5% WER on 10 words, under 10% on 60 (2024) |
| Telepath | Radio clip for glasses | $350, expected Q3 2027, pending FCC approval | None; "today the vocabulary is limited" |
| Subvocal | Radio glasses | $499 early bird, Q1 2027 | 200 or more words a minute, no WER |
| Open source webcam apps (Lipflow, silent-dictation, Chaplin) | Your webcam | Free, noncommercial weights | About 31% WER, lips only |

Tacit also ships a Mac and iPhone app to "prompt your agent from the train", so it wants the software too. The bigger unknown is Apple, which bought Q.ai (optical sensing of tiny facial movements) for about $2 billion in January 2026 and has shipped nothing from it.

## What we'll test first, and why

We'll measure the whisper before building any lip reading. If a whisper nobody can follow from a metre away still transcribes on a common mic, the camera may not be needed. No public dataset has whispered agent prompts on earbuds and laptop mics with a webcam running, so we'll record our own. The pass marks are my proposals. The literature has no agreed "usable" WER.

First, we audit the three gates, counting dropped words apart from wrong ones, with and without a held key. The aim is under 3% dropped. Second, three loudness levels (normal, inaudible at 1 m, inaudible at 30 cm) go through AirPods Pro, the MacBook's mics with voice processing on and off, a wired earbud and five recognizers, while a listener 1 m away writes down what they hear. It passes at 10% WER or less at "inaudible at 1 m" on at least one common mic.

Third, 10 to 20 people mouth replies to real agent questions, on open models used only for research, aiming for the right first guess 95% of the time among about 10 candidates. Fourth, correction (none, from text alone, or with the agent's vocabulary) must break 2% or fewer correct transcripts and leave the agent acting the same on replay.

Later tests pair the quietest whisper with lips in babble at 0 dB and minus 5 dB, aiming for a relative 20 to 30% cut in WER in hard conditions and no loss in clean ones. They also measure speed, camera start and power draw, aiming for 1 second or less from releasing fn to text in 95% of tries.

Each early experiment has a kill criterion. If no common mic reaches about 10% WER at "inaudible at 1 m", the product is a whisper mode, not "silent", and lips become the only route to privacy. If silent replies miss command accuracy even with the agent's options to pick from, we shelve the camera until a licensed model trained on silent speech exists.

## What's still open

Some of this rests on thin evidence, like late 2026 preprints and Lipflow's own figures. I also can't yet say whether AirPods gate out whispers, or how gpt-4o-transcribe, Parakeet, Voxtral and Apple's own dictation handle them. Nor do I know whether an app can turn off Center Stage for its own capture, or how comfortable people will be mouthing at a webcam.

If you need quiet today, whisper close to the mic into an app that records while you hold a key. For real silence, nothing on a Mac does it yet. We'll publish what we find. Until then, abble does the spoken version: [hold fn to dictate into any app](/blog/how-to-use-dictation-on-mac) and answer Claude Code from the notch. You can [download it](/#install). No account needed: use it free for 7 days, or buy it now for {price}, with a 7 day money back guarantee.

## Sources

- [arXiv 2611.16919](https://arxiv.org/abs/2611.16919): live dictation benchmark on whispered speech, 13 setups, 107 speakers (November 2026)
- [arXiv 2509.23833](https://arxiv.org/abs/2509.23833): whispered speech recognition by accent, Whisper large-v3
- [arXiv 2302.05907](https://arxiv.org/abs/2302.05907): LipLearner, lip commands learned from a few examples on a phone
- [arXiv 2610.30385](https://arxiv.org/abs/2610.30385): AI transcript correction with and without audio (preprint)
- Higashikawa et al.: sound pressure levels of whispered speech
- Sony CSL, SilentWhisper: whisper recognition with a close microphone on a vocabulary of 454 words
- FLARE-LLM (October 2026): open visual speech recognition model and its licence
- Petridis et al.: recognition from the lips alone of normal, whispered and silent speech
- KAIST, AAAI 2025: personalized lip reading
- Whisper-Flamingo: Whisper with video, in noise
- Read My Lips (November 2026 preprint): late fusion of lip reading guesses and Whisper with a language model
- Tacit, Telepath and Subvocal launch announcements (December 2026), for prices, timing and stated accuracy
