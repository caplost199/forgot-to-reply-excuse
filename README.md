# Forgot-to-Reply Excuse

[![make.fun · u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/caplost199/forgot-to-reply-excuse/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/caplost199/forgot-to-reply-excuse/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)

An entry for make.fun's **"Funniest One-Line Excuse for Forgetting to Reply"**
bounty: one standalone English sentence, at most 200 characters — the
funniest possible excuse for forgetting to reply to a text.

## The line

> I opened your text, composed the perfect reply in my head, felt so proud of it that I waited two days for your response — then got genuinely offended you never answered the message I never sent.

194 characters. The escalation is the joke: a reply composed only in the
head, pride in it, two days spent waiting for an answer to it, and finally
genuine offense at being "ignored" — for a message that was never sent.

## Run

Zero dependencies. `main.ts` validates the bounty gate (1–200 characters,
single line, no newline) and writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
