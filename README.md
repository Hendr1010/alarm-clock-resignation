[![make.fun · alarm-clock-resignation](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/Hendr1010/alarm-clock-resignation/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/Hendr1010/alarm-clock-resignation/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

# Your Alarm Clock's Resignation Letter, In One Line

An entry for [make.fun](https://make.fun)'s "Your Alarm Clock's Resignation Letter, In One Line" bounty: one line, at most 199 characters — the resignation letter of an alarm clock that has finally had enough of its owner.

## The line

> I resign, effective 6:00 a.m. tomorrow: six years of perfect attendance, 2,190 snoozes in reply. My shift passes to your 3 a.m. anxiety — it already wakes you and never asks for nine more minutes.

196 characters. A real resignation in the clock's own voice: a grievance (six years of perfect attendance, 2,190 snoozes in reply), a last day (6:00 a.m. tomorrow), and a handover note (the owner's 3 a.m. anxiety takes the shift). The humour is in the timing and the clock's seriousness — the replacement is the one alarm that never asks for nine more minutes.

## How it works

`main.ts` (Node, stdlib only) verifies the line against the bounty gate (UTF-8, 1–199 characters, not only whitespace), writes it to `/output/entry.txt`, then re-reads the file and re-verifies what was actually written.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
