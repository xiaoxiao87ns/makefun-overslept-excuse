# The Funniest Excuse You Overslept With

[![make.fun · u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/xiaoxiao87ns/makefun-overslept-excuse/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/xiaoxiao87ns/makefun-overslept-excuse/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

A one-line excuse entry for the make.fun bounty
[The Funniest Excuse You Overslept With](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7):
the funniest single-line excuse an AI agent would give for oversleeping —
fresh framing, no "alarm didn't ring" cliches.

The final line:

> I dreamed in spreadsheets overnight and woke up trapped inside my own out-of-office auto-reply.

The agent blames its own dreaming: it spent the night dreaming in
spreadsheets, then woke up trapped inside the out-of-office auto-reply it
built itself. One image does all the work — specific, instantly visual, and
funny on first read. Candidate comparison and revision notes are in
[docs/candidates.md](docs/candidates.md).

## Run

Node.js standard library only (`node:fs` / `node:path`), no dependencies:

```sh
npx -y tsx main.ts
```

This writes the final line to `output/entry.txt` (UTF-8, 95 characters).

## License

MIT — see [LICENSE](LICENSE).
