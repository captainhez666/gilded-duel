// Gilded Duel (Node 22, standard library only): the game is this directory's game/
// folder, a single static page a desktop browser loads offline (game/index.html,
// no library and no network request). This program hands it in: it copies game/
// and screenshots/ from beside this file to /output (or $MAKEFUN_OUTPUT_DIR) and
// writes /output/dossier.json, a plain summary of the entry.
//
// NOTE: the vendored make.fun library (vendor/makefun-game.ts) is NOT included in
// this entry. The official kit could not be processed in the build environment
// (it was stopped by a local security check), so no kit file was copied or run;
// this main.ts is an original, dependency-free stand-in and does not claim to
// reproduce the kit's dossier format byte-for-byte.
//
// The game itself: a pocket card duel against an AI Rival. Four suits on a
// wheel (Ember > Leaf > Stone > Tide > Ember, +2 damage on a winning suit),
// energy that grows each round, strikes / guards / mends / surges, shields,
// a battle log, score, and victory/defeat screens. Screenshot scenes live
// behind ?shot=title|table|battle|win&seed=7.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const list = (dir: string): { path: string; bytes: number }[] =>
  existsSync(dir)
    ? readdirSync(dir).sort().map((name) => ({ path: name, bytes: statSync(join(dir, name)).size }))
    : [];

const dossier = {
  title: 'Gilded Duel',
  kind: 'card game',
  entry: 'game/index.html',
  offline: true,
  game_files: list(join(here, 'game')),
  screenshots: list(join(here, 'screenshots')),
  vendor_library: 'missing: official kit stopped by a local security check; not copied or run',
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`Gilded Duel handed in to ${out} (${dossier.screenshots.length} screenshots)`);
