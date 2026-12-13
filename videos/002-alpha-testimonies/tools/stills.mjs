// Render specific frames of a composition as JPEGs after one bundle.
// Usage: node tools/stills.mjs <compId> <outDir> <frame,frame,...>
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
import {globSync} from 'node:fs';

const [, , compId, outDir, framesArg] = process.argv;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const browser = globSync('/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell')[0];
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const composition = await selectComposition({serveUrl, id: compId, browserExecutable: browser});
for (const fr of framesArg.split(',').map(Number)) {
  const out = path.join(outDir, `${compId}-${String(fr).padStart(4, '0')}.jpg`);
  await renderStill({serveUrl, composition, frame: fr, output: out, imageFormat: 'jpeg', jpegQuality: 85, browserExecutable: browser, scale: 0.5});
  process.stdout.write(`${fr} `);
}
console.log('done');
