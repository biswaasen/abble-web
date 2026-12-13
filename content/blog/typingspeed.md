---
slug: average-typing-speed
title: "Average typing speed vs speaking speed"
description: "The average typing speed is about 52 words per minute on a keyboard and 36 on a phone, while people speak at about 196. What five published studies found."
keyword: "average typing speed"
cluster: "work"
date: "2026-12-11"
updated: "2026-12-13"
faqs:
  - q: "What is the average typing speed?"
    a: "About 52 words per minute on a computer keyboard. A study of 168,960 volunteers by researchers at Aalto University and the University of Cambridge measured an average of 51.56 words per minute, with a standard deviation of 20.2, and a later study of 37,370 volunteers measured 36.2 on a phone."
  - q: "What is a good typing speed?"
    a: "In the study of 168,960 people, the fastest 10% typed above about 78 words per minute and the slowest 10% below about 26, and the fastest typists reached 120 or more. Anything above about 52 is faster than average."
  - q: "How fast do people speak?"
    a: "In recorded English phone conversations, about 196 words per minute, counting all words over the whole call (Yuan, Liberman and Cieri, 2006). A 2019 review of 77 studies put reading aloud at 183 words per minute. Both are more than three times the average typing speed."
  - q: "Is speaking faster than typing?"
    a: "Yes, even after fixing mistakes. In a lab study, people entered English text by speech recognition at 153 words per minute and by phone keyboard at 52, with the time spent on corrections included. The authors note the test used short phrases in a quiet room, not writing people did on their own."
  - q: "How is typing speed measured?"
    a: "As words per minute, where a word is counted as five characters. In the large Aalto study, the clock ran from the first to the last keypress of each sentence, and people typed 15 sentences they had read and memorised first."
---

The average typing speed on a computer keyboard is **about 52 words per minute**. That's the mean from 168,960 volunteers in a 2018 study by researchers at Aalto University and the University of Cambridge. On a phone it drops to about 36. People talk far faster: about 196 words per minute on the phone, and 183 when they read aloud.

Speech still wins once mistakes count. In a lab test, people entered text by speech recognition almost three times as fast as on a phone keyboard, including the time spent fixing errors.

I went looking for these numbers because abble, the Mac dictation app we're building, rests on the idea that talking beats typing. I wanted the size of the gap from published studies, not app marketing, so every number below comes from the five papers in the Sources.

## The numbers side by side

| What people did | Average speed | Study |
|---|---|---|
| Typed on a computer keyboard | 51.56 words per minute | Dhakal et al., 2018: 168,960 volunteers |
| Typed on a phone | 36.2 words per minute | Palin et al., 2019: 37,370 volunteers |
| Typed on a phone keyboard in a lab | 52 words per minute (English) | Ruan et al., 2017 |
| Dictated in a lab, corrections included | 153 words per minute (English) | Ruan et al., 2017 |
| Read aloud | 183 words per minute | Brysbaert, 2019: review of 77 studies |
| Talked on the phone | 196 words per minute | Yuan, Liberman and Cieri, 2006 |

## Average typing speed on a computer

The biggest study I found is "Observations on Typing from 136 Million Keystrokes" by Vivek Dhakal, Anna Maria Feit, Per Ola Kristensson and Antti Oulasvirta, presented at the ACM's CHI 2018 conference.

In an online typing test, each volunteer read and memorised a sentence, then typed it, 15 times in all. Speed was the length of what they typed, counting five characters as one word, divided by the time from the first keypress to the last. The analysis covers the 168,960 people who finished all 15 sentences and a short questionnaire.

They came from 218 countries, 68% of them in the US. Their average age was 24.5, 72% had taken a typing course, and they typed 3.2 hours a day on average. The authors point out that these were volunteers who chose to test their typing, not a random sample.

The average was 51.56 words per minute, with a standard deviation of 20.2, so speeds varied a lot. Errors were rare: mistakes left uncorrected came to 1.17% of the text, and faster typists generally made fewer. People who had taken a typing course averaged 54.35 words per minute against 49.00 for those who hadn't, which the authors call a relatively small difference.

They also found that pressing the next key before releasing the last, which they call rollover, was surprisingly common.

## What counts as a good typing speed

The same study splits people into groups. The slowest 10% typed below about 26 words per minute, with a group average of 20.91. The fastest 10% typed above about 78, averaging 89.56, and the very fastest reached 120 or more.

If you type above about 52 words per minute in a test, you're faster than average. Above about 78, you're in the top tenth of the people who took this one.

## Average typing speed on a phone

Several of the same researchers ran a mobile version, "How do People Type on Mobile Devices? Observations from a Study with 37,000 Volunteers" by Palin, Feit, Kim, Kristensson and Oulasvirta, at MobileHCI 2019. Its 37,370 volunteers averaged 36.2 words per minute and left 2.3% of the text uncorrected. That's about 70% of desktop speed, and the authors note that people reach it with only one or two fingers.

Over 74% typed with both thumbs, which was significantly faster than one thumb or an index finger. People aged 10 to 19 were fastest, even though they spent less time on their phones than people aged 20 to 39. People who used autocorrect typed faster, while those who picked the keyboard's suggested words by hand typed slower.

## How fast people talk

Jiahong Yuan, Mark Liberman and Christopher Cieri at the University of Pennsylvania measured speaking rate in large collections of recorded phone calls, published at Interspeech 2006. In the English Switchboard calls, dividing all the words both people spoke by the length of the call gives **196 words per minute** on average. Single calls ranged from 111 to 291.

Leave out silences and other noises and the net rate is 236. People talked faster with friends and family (214) than with strangers (193), older speakers talked more slowly, and men talked about 2% faster than women. More on what changes the rate in [average words per minute when speaking](/blog/average-words-per-minute-speaking).

Marc Brysbaert of Ghent University reviewed reading speed in the Journal of Memory and Language in 2019. Across 77 studies with 5,965 participants, adults read aloud at 183 words per minute. Silent reading in English averaged 238 for nonfiction and 260 for fiction, across 190 studies and 18,573 participants.

Put together, everyday English speech runs at roughly 180 to 215 words per minute, about three and a half to four times the average typing speed.

## Is dictation faster than typing?

Speaking speed isn't dictation speed, because speech recognition makes mistakes and fixing them takes time. A 2017 study by Sherry Ruan, Jacob Wobbrock, Kenny Liou, Andrew Ng and James Landay, from Stanford, the University of Washington and Baidu, measured exactly that.

They had 48 university students, 24 native speakers of American English and 24 of Mandarin, copy short phrases on an iPhone 6 Plus in a quiet lab. Each used both Baidu's Deep Speech 2 speech recognition and Apple's standard keyboard. For speech, the clock ran from the first sound to the last edit, so fixing errors counted.

In English, speech reached **153 words per minute** against 52 by keyboard, 2.93 times faster. In Mandarin it was 123 against 43, or 2.87 times faster. Speech made fewer errors along the way but left slightly more in the final text, 1.30% against 0.79%.

The authors spell out the limits. It was a lab with ideal conditions, people copied phrases rather than writing their own, and the keyboard was a phone's. They call for more study outside the lab, and note that as recently as 1999, researchers found speech input far less accurate than a desktop keyboard. Recognition has improved a great deal since.

## What the gap means for a day of writing

These studies don't measure quite the same thing. Typing studies count five characters as a word, while speech studies count the words people say. Typing tests time copying, not deciding what to write. And phone call rates count every word spoken, not words that would end up in a document. Treat the comparison as a rough ratio, though the direction is clear.

Take 1,000 words, counting input time only. On a phone at 36.2 words per minute that's about 28 minutes, and on a computer keyboard at 51.56 about 19. The fastest tenth of typists, at 89.56, need about 11. Speech recognition with corrections, at the lab's 153, takes about 6.5.

For scale, say you write 3,000 words a week. At the average typing speed that's about 58 minutes of keystrokes, and at the lab dictation speed about 20 minutes of talking.

Typing still wins for small edits, since one character is quicker with a key than a sentence, and for symbols and code syntax, unless you use a command tool like Talon or describe the change to an AI agent; our post on [voice coding](/blog/voice-coding) covers both. An open office or a quiet train isn't the place to dictate a private email. And any speech engine can trip on names and jargon, though a personal word list helps.

## What I'd do

If you write a lot, I'd talk the long parts and keep the keyboard for edits. On a Mac, start free with Apple's Dictation, which works anywhere you can type; our guide to [using dictation on a Mac](/blog/how-to-use-dictation-on-mac) shows how. If you dictate every day, compare apps in [the best dictation software for Mac, Windows and phones](/blog/best-dictation-software). If you write code with AI agents, see [how to talk to Claude Code with your voice](/blog/claude-code-voice).

abble, our Mac app, is built for this. Hold fn, talk and let go, and the text lands in any app. It runs on Apple's speech engine on the Mac by default, so it works offline and your audio stays put, and you can add your own words and text replacements. It's Mac only, on macOS 26 or later with Apple silicon.

It costs $2.99, paid once, at our launch price, with unlimited dictation and no subscription. The private beta opens on 18 January 2027 and the public launch is on 16 February 2027. [Get early access](/download) to try it.

## Sources

- [Dhakal, Feit, Kristensson and Oulasvirta (2018), Observations on Typing from 136 Million Keystrokes, CHI '18](https://userinterfaces.aalto.fi/136Mkeystrokes/) ([paper PDF](https://www.pokristensson.com/pubs/DhakalEtAlCHI2018.pdf), [DOI 10.1145/3173574.3174220](https://doi.org/10.1145/3173574.3174220)): average typing speed, fastest typists, groups, errors, training, participants and method
- [Palin, Feit, Kim, Kristensson and Oulasvirta (2019), How do People Type on Mobile Devices? Observations from a Study with 37,000 Volunteers, MobileHCI '19](https://userinterfaces.aalto.fi/typing37k/): average phone typing speed, errors, thumbs, age, autocorrect
- [Ruan, Wobbrock, Liou, Ng and Landay (2017), Comparing Speech and Keyboard Text Entry for Short Messages in Two Languages on Touchscreen Phones, PACM IMWUT 1(4), article 159](https://faculty.washington.edu/wobbrock/pubs/ubicomp-17.pdf) ([DOI 10.1145/3161187](https://doi.org/10.1145/3161187)): speech against keyboard speed and errors, method and caveats
- [Yuan, Liberman and Cieri (2006), Towards an Integrated Understanding of Speaking Rate in Conversation, Interspeech 2006](https://www.ldc.upenn.edu/sites/default/files/interspeech2006-towards-integrated-understanding.pdf): conversational speaking rates, friends against strangers, age and sex
- [Brysbaert (2019), How many words do we read per minute? A review and meta-analysis of reading rate, Journal of Memory and Language 109, 104047](https://doi.org/10.1016/j.jml.2019.104047): reading aloud and silent reading rates
