---
slug: is-wispr-flow-safe
title: "Is Wispr Flow safe? Where your voice goes"
description: "Is Wispr Flow safe? Where your audio, screen text and transcripts go, according to Wispr's privacy policy and help centre, and which settings to change."
keyword: "is wispr flow safe"
cluster: "rivals"
date: "2026-12-11"
faqs:
  - q: "Is Wispr Flow safe to use?"
    a: "For everyday writing, yes, by the standards of cloud software. It encrypts data in transit and at rest, holds a SOC 2 Type II report, lets you switch off model training and storage, and promises not to sell your data. Every dictation is still transcribed in the cloud in the US, and on Free and Pro plans model training is on until you turn it off."
  - q: "Does Wispr Flow record everything I say?"
    a: "No. Wispr's security page says that on Mac, Windows and Android, dictation records only while you press your shortcut. On iPhone, background Flow keeps recording from the microphone so you don't have to switch apps, but it transcribes only when you start a dictation, and Notetaker transcribes only after you click Start Notetaker."
  - q: "Does Wispr Flow take screenshots?"
    a: "Only if you turn on a separate screen capture option, which is off by default. Context Awareness, which is on by default on Mac and Windows, reads limited text from the app you're dictating into and sends it with your audio. You can turn it off in Settings, under Data and Privacy."
  - q: "Does Wispr Flow use my voice to train its AI?"
    a: "Only if Improve the model for everyone is on, which Wispr's help centre says is the default for Free and Pro and locked off for Growth and Enterprise. Wispr says its outside AI providers don't train on your data. A dictation you report to Wispr can be used for training even with sharing off."
  - q: "Does Wispr Flow work offline?"
    a: "No. Wispr's help centre says transcription needs an internet connection, and its security page says there is no offline version. abble, the Mac app we make, uses Apple's speech engine on the Mac by default, so it works offline."
---

Say you're a lawyer dictating a quick note about a client into Slack. Before the words appear, the audio has gone to Wispr's servers in the US, with the app's name and, by default, some of the text on your screen.

Is Wispr Flow safe? For everyday writing, **yes, by the standards of cloud software**. It encrypts your data, holds a SOC 2 Type II report, says it never sells your data, and lets you opt out of model training. But every word you dictate goes to the cloud, and on the Free and Pro plans your recordings can be used to improve Wispr's models until you switch that off.

I'm building abble, a rival Mac dictation app, and our guide to [the best Wispr Flow alternatives for Mac](/blog/wispr-flow-alternatives) covers the other options. Here I've stuck to Wispr's own words: its privacy policy, security page, Trust Center and help centre, read on 11 December 2026 and linked where I use them.

## Where your audio goes

Wispr Flow doesn't transcribe on your computer. Its [Data Controls page](https://wisprflow.ai/data-controls) says "Transcription always occurs on the cloud." Its [security page](https://wisprflow.ai/security) gives two reasons, the newest model for everyone and less battery drain, and says Wispr doesn't offer a version you host yourself, a private tenant or an offline version.

The [Trust Center](https://trust.wispr.ai/) describes the route. Dictation audio passes through Wispr's Google Cloud routing layer to its own speech and formatting models, hosted on Baseten and Modal. ElevenLabs transcribes languages outside Wispr's main ones, and OpenAI formats text in other languages and acts as a fallback. Notetaker mainly uses Soniox to transcribe, with Anthropic, OpenAI and Cerebras for summaries and chat.

All of it is processed and stored in the US, on AWS in Northern Virginia, with failover in Northern California, and Wispr offers no data residency anywhere else. Wispr says its AI providers process your data only to run the service and don't train on it. The [privacy policy](https://wisprflow.ai/privacy-policy) says content sent to them is "generally deleted within 30 days," and the Data Controls page says every outside model used for dictation is under a zero data retention agreement.

Its help centre also says [transcription needs internet access](https://docs.wisprflow.ai/articles/2772472373-what-is-flow), so Flow can't type offline.

## What it reads from your screen

Context Awareness helps Flow spell names and match the app you're writing in. Wispr's [help article](https://docs.wisprflow.ai/articles/4678293671-feature-context-awareness) says it's on by default on Mac and Windows. On a desktop it can pick up text on screen, conversation text and participants, and variable and file names in code editors, and it's sent with your audio while you dictate.

It skips standard password fields, fields that only take numbers, browser address bars, and banking and financial apps. On a Mac, though, custom or web password fields "may be read like normal text fields" if they aren't marked as secure.

Screenshots need both Context Awareness and a separate screen capture option, which is off by default. Some context, such as screenshots and extracted words in your local history, can stay on your computer. Wispr's own advice is to turn Context Awareness off in legal, healthcare or other regulated work.

With it off, Flow still sends the app you're in and, in a browser, the website domain. It still reads the text right around your cursor to fix capitals and spacing, but Wispr says that text stays on your device.

The security page answers two other common worries. On Mac, Windows and Android, Flow records only while you press your shortcut. On iPhone, background Flow keeps recording from the microphone but only transcribes when you start a dictation. And although a background process watches for your shortcut, Wispr says it doesn't record, log or send anything you type outside a dictation.

## Does Wispr Flow train on your voice?

Only if Improve the model for everyone is on. That setting covers your audio, transcripts and edits, in dictation and Notetaker. Wispr's [security and privacy overview](https://docs.wisprflow.ai/articles/3467817258-security-and-compliance-faq) says it's on by default for Free and Pro, with the choice shown during setup. Growth and Enterprise keep it off, and admins can't turn it back on.

Wispr's [guide to data sharing](https://docs.wisprflow.ai/articles/3842996553-privacy-mode-private-cloud-sync) says turning it off doesn't stop cloud processing, and Flow still uploads details such as word count, duration, app, URL and timestamp. Each dictation keeps the setting it was recorded under, so switching sharing off later isn't a request to delete what was already shared.

Reporting a dictation sends its text, audio, logs and an optional screenshot to Wispr, which keeps it and can train on it, even if sharing was off. Wispr's advice is blunt: "For confidential or privileged content, turn Improve the model for everyone off before recording."

## Storage, deletion and audits

Wispr's pages describe server storage two ways. The security page says the Dictation cloud storage switch decides whether transcripts and audio are kept on Wispr's servers, and that with it off, audio is discarded once transcribed. The newer help overview says that switch doesn't currently change what Wispr stores, and that the training setting decides it: with that off, Wispr keeps only metadata. If you want the least kept, turn both off.

Notetaker transcripts and summaries live in Wispr's cloud, where you can set how long transcripts are kept, and uploaded meeting audio is deleted after 7 days. Under Settings, then Data and Privacy, Download your data gives you an export, and Delete your data removes your content but keeps your account. Wispr's [data requests article](https://docs.wisprflow.ai/articles/8254696706-data-requests-get-a-copy-of-your-data-or-ask-us-to-delete-it) says deletion can take up to 30 days, and that deleting your account also tells its providers to delete your data.

Data is encrypted with TLS 1.2 or later in transit and AES-256 at rest. Wispr notes that isn't end to end encryption in the strict sense, because it has to process the audio, and it manages the keys itself. It has a SOC 2 Type I report (audited by A-LIGN in April 2026) and a Type II report, both through the Trust Center. The help centre says the Trust Center holds the ISO 27001:2022 certificate, though the security page still called it pending when I checked.

The audits covered dictation. Notetaker launched after those audit periods and wasn't assessed. HIPAA cover comes on Growth and Enterprise with a signed business associate agreement, and Wispr has an outside firm run a penetration test every year.

## What I'd change if I kept Wispr Flow

Go back to the lawyer at the top. On a Free or Pro plan with default settings, that note went to the US cloud with the app name, text from Slack and usage details, and it can be used for training. After the changes below, the audio, app name and usage details still go, but the screen text and the training stop. Settings can't take you further than that: Flow has no offline mode, processing is US only, and Notetaker isn't covered by the audits yet.

If you dictate client, patient or legal material, follow Wispr's own advice and change the defaults first. All of these are in Settings, under Data and Privacy:

1. Turn off Improve the model for everyone, before you dictate anything sensitive.
2. Turn off Dictation cloud storage.
3. Turn off Context awareness if your work is sensitive.
4. Leave the screen capture option off.
5. Set local dictation history to delete every 24 hours, or not to store it at all (desktop only for now).

And don't report a dictation that contains anything private.

## How abble handles your voice

abble is the Mac dictation app we're building. You hold fn and talk, and the text lands in any app. By default it uses Apple's speech engine on the Mac, so your audio stays there and dictation works offline. Meetings you record with a double press of fn are transcribed on the Mac too, and the transcripts stay there.

I made that the default for the reasons in this post. If the audio never leaves the Mac, most of these switches stop mattering. Cloud speech is something you turn on yourself: today that means adding your own Groq key, and then your audio goes to Groq. Pro also has a planned cloud accuracy mode, up to 25 hours a month.

abble gives up things for that. Wispr Flow cleans up filler words and spoken corrections today, and abble's version is only planned. Wispr runs on Mac, Windows, iPhone and Android, while abble is Mac only and needs macOS 26 or later on Apple silicon. And abble isn't out yet: the private beta opens on 18 January 2027, and the public launch is 16 February 2027.

abble is free for 3,000 words a week, and Pro is $3.99 a month at our prices before launch, against $15 for Wispr Flow Pro. Our [Wispr Flow pricing guide](/blog/wispr-flow-pricing) has every plan, and [abble vs Wispr Flow](/vs/wispr-flow) puts the two side by side. You can also go back to [our list of Wispr Flow alternatives](/blog/wispr-flow-alternatives), or [get early access to abble](/download).

## Sources

All pages checked 11 December 2026.

- Wispr Flow [privacy policy](https://wisprflow.ai/privacy-policy), last updated 19 August 2026 (what's collected, US transfer, deletion by outside providers), and [Data Controls](https://wisprflow.ai/data-controls), last updated 18 August 2026 (cloud transcription, zero retention agreements, no sale of data)
- [Wispr Flow security page](https://wisprflow.ai/security) (recording, keystrokes, Context Awareness, storage, location, encryption, audits) and [Wispr Flow Trust Center](https://trust.wispr.ai/) (audio route and subprocessors, compliance reports)
- Wispr help: [Security and privacy overview](https://docs.wisprflow.ai/articles/3467817258-security-and-compliance-faq) (training defaults, storage, Notetaker audio, audit scope, ISO certificate) and [Manage data sharing, cloud storage and local history](https://docs.wisprflow.ai/articles/3842996553-privacy-mode-private-cloud-sync) (what sharing off covers, reporting)
- Wispr help: [Context Awareness](https://docs.wisprflow.ai/articles/4678293671-feature-context-awareness) (default, what's read, screenshots, password fields) and [Data requests](https://docs.wisprflow.ai/articles/8254696706-data-requests-get-a-copy-of-your-data-or-ask-us-to-delete-it) (export and deletion)
- Wispr help: [What is Wispr Flow?](https://docs.wisprflow.ai/articles/2772472373-what-is-flow) (internet requirement), and [Wispr Flow pricing](https://wisprflow.ai/pricing) (Pro price, platforms)
