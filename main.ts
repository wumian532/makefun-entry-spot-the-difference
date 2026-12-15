// Entrypoint for Double Plate: Illustrated Spot-the-Difference Folio (Node 22 stdlib only).
// Copies static game/ and browser-rendered screenshots/ into /output (or MAKEFUN_OUTPUT_DIR)
// and emits deterministic /output/dossier.json via vendor/makefun-game.ts.

import {
  closeSync,
  cpSync,
  existsSync,
  mkdirSync,
  openSync,
  readSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function verifyScreenshotsDir(shotsPath: string): void {
  if (!existsSync(shotsPath) || !statSync(shotsPath).isDirectory()) {
    throw new DossierError('screenshots/ directory is missing', null);
  }
  const files = readdirSync(shotsPath)
    .filter((name) => !name.startsWith('.'))
    .sort();
  if (files.length < 3 || files.length > 4) {
    throw new DossierError(`screenshots/ must contain 3 or 4 images (found ${files.length})`, 'screenshots.max');
  }
  const head = Buffer.alloc(8);
  for (const name of files) {
    const filePath = join(shotsPath, name);
    const size = statSync(filePath).size;
    if (size > 262144) {
      throw new DossierError(`screenshots/${name} exceeds 256 KiB (${size} bytes)`, 'screenshots.max_bytes');
    }
    const fd = openSync(filePath, 'r');
    try {
      readSync(fd, head, 0, 8, 0);
    } finally {
      closeSync(fd);
    }
    const isPng = head.equals(PNG_MAGIC);
    const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    if (!isPng && !isJpeg) {
      throw new DossierError(`screenshots/${name} is neither PNG nor JPEG`, null);
    }
  }
}

function copySortedTree(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  const entries = readdirSync(sourceDir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith('.'))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  for (const entry of entries) {
    const srcPath = join(sourceDir, entry.name);
    const dstPath = join(targetDir, entry.name);
    if (entry.isDirectory()) {
      copySortedTree(srcPath, dstPath);
    } else if (entry.isFile()) {
      cpSync(srcPath, dstPath);
    }
  }
}

function exportSubmission(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  const targetGame = join(targetDir, 'game');
  const targetShots = join(targetDir, 'screenshots');
  rmSync(targetGame, { recursive: true, force: true });
  rmSync(targetShots, { recursive: true, force: true });

  copySortedTree(join(sourceDir, 'game'), targetGame);

  mkdirSync(targetShots, { recursive: true });
  const sourceShots = join(sourceDir, 'screenshots');
  if (existsSync(sourceShots) && statSync(sourceShots).isDirectory()) {
    copySortedTree(sourceShots, targetShots);
  }
  verifyScreenshotsDir(targetShots);

  const dossierBytes = buildDossier(targetDir, GATE_CAPS);
  writeFileSync(join(targetDir, 'dossier.json'), dossierBytes);
}

try {
  exportSubmission(repoRoot, outputDir);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Dossier validation failed (${error.limit ?? 'rule'}): ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
