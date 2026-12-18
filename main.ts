// Gilded Duel entrypoint.
// The playable game is a dependency-free static page in game/index.html.
// Running this file copies the game and its screenshots to the output
// directory and writes a small dossier describing the entry.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function inventory(folder: string) {
  const full = join(root, folder);
  if (!existsSync(full)) return [];
  return readdirSync(full)
    .sort()
    .map((name) => ({ name, bytes: statSync(join(full, name)).size }));
}

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });

const dossier = {
  title: "Gilded Duel",
  kind: "card game",
  entrypoint: "game/index.html",
  offline: true,
  networkRequests: 0,
  gameFiles: inventory("game"),
  screenshots: inventory("screenshots"),
  rules: "Four suits on a wheel; a winning suit deals +2 damage. First to 0 HP falls.",
};
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Gilded Duel ready:", dossier.screenshots.length, "screenshots copied to", outDir);
