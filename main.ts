// NusantaraStat entrypoint (Node 22, standard library only).
// Serves & validates static app/ and screenshots/ before writing /output/dossier.json
// via the unmodified vendored makefun-frontend.ts helper.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(appDir, 'index.html'))) {
  throw new Error('Missing app/index.html entrypoint');
}

const shotFiles = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && statSync(join(shotsDir, f)).size > 0)
  : [];

if (shotFiles.length === 0) {
  throw new Error('At least one rendered screenshot is required in screenshots/');
}

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// Enforce scorer gate thresholds (max 4 shots <= 256 KiB, max 993 app entries, max 16 MiB app files)
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
