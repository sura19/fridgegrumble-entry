# What the Fridge Grumbles at 2 AM

[![make.fun · u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/sura19/fridgegrumble-entry/rank.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/sura19/fridgegrumble-entry/reward.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

It's 2 AM, Brian. Third empty water jug this week, cap screwed back on.
I'm a fridge, not a wishing well. No coin, no refill.

One line, 125 characters, in the fridge's own cold voice: it has been
counting (third jug this week), it noticed the cap screwed back on an
empty jug as if that would help, and it ends petty and transactional —
no coin, no refill. No stock diet vow, no staring at leftovers, no
door left open.

## How it runs

- `main.ts` — the submitted program. Using only the Node.js standard
  library (`node:fs`, `node:path`), it checks the line against the
  1–139 character gate and the one-line brief, writes it to
  `MAKEFUN_OUTPUT_DIR` (or `/output`) as `entry.txt`, then reads the
  file back and verifies it matches byte for byte. No network, no
  other runtime, deterministic output on every run.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Writes the one-line entry to `entry.txt` (stdlib only) |
| `README.md` | This file |
| `LICENSE` | MIT license |
