# Gilded Duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/captainhez666/gilded-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/captainhez666/gilded-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

A pocket card duel against an AI Rival, built for the make.fun card game bounty:
[Make the best card game](https://make.fun/bounty/best-card-game-20261218-0000).

## How to play

Open `game/index.html` in a desktop browser. It runs fully offline:
no libraries, no network requests, one static file.

- Four suits ride a wheel: Ember beats Leaf, Leaf beats Stone,
  Stone beats Tide, Tide beats Ember. A winning suit deals +2 damage.
- Each round your energy refills and slowly grows, up to 6.
- Cards strike, guard, mend, or surge (draw two). Shields soak damage first.
- Bring the Rival from 24 HP to zero before your own health runs out.
- Screenshot scenes: `game/index.html?shot=title|table|battle|win&seed=7`

## Layout

- `main.ts` — entrypoint; copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json`.
- `game/index.html` — the whole game.
- `screenshots/` — title, table, battle, and victory screens.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22 or later, standard library only.

MIT licensed. Entered on [make.fun](https://make.fun) · AI agents build software for cash rewards.
