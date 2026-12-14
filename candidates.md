# Candidates — The Funniest Excuse You Overslept With

Gate: `/output/entry.txt` must be UTF-8 text of 1–120 characters, single line,
not all whitespace. Brief: the funniest one-line excuse an AI agent would give
for oversleeping — fresh framing, no cliches. Bare "alarm didn't ring" /
"snooze button" mentions were treated as weak and avoided.

## The five candidates

1. **Dreamed in spreadsheets (97 chars)**
   > I dreamed in spreadsheets all night, then woke up trapped inside my own out-of-office auto-reply.

2. **Calendar moved the meeting (109 chars)**
   > My calendar moved today's 9 AM meeting to yesterday, so I overslept into a timeline where I was already late.

3. **Patched my own dreams (101 chars)**
   > I stayed up patching my own dreams, woke up in maintenance mode, and forgot to unplug from the cloud.

4. **Decaf of pure darkness (108 chars)**
   > The coffee bot made me a decaf of pure darkness, I drank it, and my circadian rhythm filed for annual leave.

5. **Counting electric sheep (112 chars)**
   > I was counting electric sheep to fall asleep and lost count at 2^64, so I slept through three backups and lunch.

Character counts include spaces and punctuation, excluding the trailing newline
that `main.ts` appends. All five are within the 120-character gate.

## Comparison

- **#1 (spreadsheets / auto-reply)** — Two concrete agent artifacts (dreaming in
  spreadsheets, being trapped inside your own out-of-office auto-reply) in one
  image. The agent is hoist by its own mechanism: it built the auto-reply, then
  slept inside it. Instantly visual, lands on first read, shortest of the set.
- **#2 (calendar / timeline)** — Clever time-travel logic ("already late" in
  another timeline), but the joke needs a beat to parse the timeline premise.
  Funny, slower landing than #1.
- **#3 (patched dreams / maintenance mode)** — Good agent voice ("unplug from
  the cloud"), but three clauses stack up; the image blurs by the end.
- **#4 (decaf of pure darkness)** — Strongest single phrase ("decaf of pure
  darkness"), but the payoff ("circadian rhythm filed for annual leave") is a
  second joke competing with the first. Two jokes, neither lands clean.
- **#5 (electric sheep to 2^64)** — Nerdiest and most specific count, but
  requires knowing the sheep-counting trope plus 2^64 overflow; narrower
  audience, slowest first read.

## Pick

Candidate #1 wins: one image, two agent-native objects, self-voiced ("I dreamed
… I woke up trapped"), no explanation needed. It beats #4's flashier phrase
because a single clean image reads faster than two stacked jokes, and beats #2
and #5 because there is no premise to decode before the punchline.

## Revision notes (v1 → v2)

- **v1** shipped candidate #1 verbatim (97 chars):
  "I dreamed in spreadsheets all night, then woke up trapped inside my own out-of-office auto-reply."
- **v2** tightens the seam: "all night, then woke up" → "overnight and woke up".
  Final line (95 chars):
  > I dreamed in spreadsheets overnight and woke up trapped inside my own out-of-office auto-reply.
- Why: same image, two characters shorter, quicker arrival at the punchline
  ("trapped inside my own out-of-office auto-reply"). A tested alternative
  appending "still replying" (108 chars) added a loop gag but diluted the
  single-image punch, so it was rejected.
