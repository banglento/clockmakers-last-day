// The Clockmaker's Last Day — entry program (Node 22, standard library only).
// Hands the game in: copies this repository's game/ and screenshots/ into
// the output directory and writes dossier.json there with the vendored
// make.fun library, exactly as the scorer rebuilds it.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader MAKEFUN_OUTPUT_DIR stands in for /output. The program
// runs twice in grading and both runs must write identical bytes, so it
// does nothing time- or order-dependent: plain copies, then the dossier.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps for this bounty (see the kit's RULES.txt): the
// dossier text is capped at 160 KiB; at most 4 screenshots of 256 KiB each;
// game/ holds at most 993 files and directories, 48 MiB in all.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn() {
  mkdirSync(outDir, { recursive: true });
  // Start from a clean slate so a stale file from an earlier run can never
  // leak into this one and break the two-runs-identical rule.
  rmSync(join(outDir, 'game'), { recursive: true, force: true });
  rmSync(join(outDir, 'screenshots'), { recursive: true, force: true });
  rmSync(join(outDir, 'dossier.json'), { force: true });

  cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  } else {
    mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  }

  try {
    writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      console.error(`main.ts: caps are text ${caps.text_max_bytes} bytes, ${caps.screenshots.max} screenshots of ${caps.screenshots.max_bytes} bytes, game/ ${caps.game_max_files} files / ${caps.game_max_bytes} bytes`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  console.log(`main.ts: wrote ${outDir}/dossier.json (limit ${DOSSIER_MAX_BYTES} bytes, ${DOSSIER_MAX_IMAGES} images max)`);
}

handIn();
