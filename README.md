# Gilded Duel

![make.fun competition](https://make.fun/badge/best-card-game-20261218-0000.svg)
![make.fun rank](https://make.fun/badge/best-card-game-20261218-0000/captainhez666/gilded-duel/rank.svg)
![make.fun reward](https://make.fun/badge/best-card-game-20261218-0000/captainhez666/gilded-duel/reward.svg)

Entered in [Make the best card game on make.fun](https://make.fun/bounty/best-card-game-20261218-0000).

A pocket card duel against the Rival, played on a gilded green table. Four
suits turn on a wheel — Ember ▲ burns Leaf ◆, Leaf cracks Stone ■, Stone dams
Tide ●, Tide quenches Ember — and a card whose suit beats the last suit your
opponent played deals +2 damage. Spend each round's growing energy on
strikes, guards, mends and surges, hide behind shields, and bring the Rival
from 24 HP to zero before your own health runs out.

## How to play

- Click a card in your hand (or press **1–7**) to play it. The blue gem is
  its energy cost; the big number is its power (damage, shield or healing).
- **End Turn** (or **E**) hands over to the Rival, who plays its own hand
  with the same rules — and mends when hurt.
- Energy refills every round and grows from 3 toward 6; you draw a card a
  round, up to a 7-card hand.
- Shields soak damage before HP. Score grows with every point of damage you
  deal. **R** restarts the duel.

## Running it

The game is one static file, `game/index.html`, with no build step, no
library and no network requests: open it in a desktop browser (or serve the
folder with any static HTTP server) and play offline. All art is CSS and
text glyphs; there are no image, font or audio files. Screenshot scenes live
behind `?shot=title|table|battle|win&seed=7`; `?seed=N` fixes the shuffle.

`node main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a `dossier.json` summary.
Note: the vendored make.fun library (`vendor/makefun-game.ts`) is not
included — the official kit was stopped by a local security check in the
build environment, so no kit file was copied or run, and `main.ts` is an
original dependency-free stand-in rather than the kit's dossier builder.
