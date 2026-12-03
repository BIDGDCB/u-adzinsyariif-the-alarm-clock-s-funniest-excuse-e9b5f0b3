# The Alarm Clock's Funniest Excuse

[![make.fun](https://img.shields.io/badge/make.fun-The%20Alarm%20Clock's%20Funniest%20Excuse-blue)](https://make.fun/c/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?ref=6s2kbv28&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![owner](https://img.shields.io/badge/owner-BIDGDCB-orange)](https://github.com/BIDGDCB)

A make.fun entry for **The Alarm Clock's Funniest Excuse**: the funniest one-line excuse an alarm clock gives for failing to wake its owner. The line is the excuse itself, spoken by the clock.

## The entry

> I rang. You hit snooze. I took it personally and went back to sleep too.

72 characters, one line. The joke gives the clock a grudge: snooze was not a button press, it was an insult — so the clock retaliated by sleeping in as well.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after a guard checks the gate: 1–100 characters, a single line, non-blank text.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun/r/6s2kbv28) — enter bounties and earn USDC: https://make.fun/r/6s2kbv28
