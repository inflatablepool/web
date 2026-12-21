#!/usr/bin/env node
/**
 * SPA / compliance wording audit (GEO V3, phase 6).
 *
 * Reports localized copy that still describes SPA tubs as "constant
 * temperature" or self-heating. These are translation-review items: the
 * English source was corrected, but compliance copy must not be machine
 * rewritten, so this script produces a work list instead of editing locales.
 *
 * Exit code is 0 by default (report-only). `--strict` fails when matches exist.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = path.join(ROOT, 'src', 'data', 'pages');
const CONTENT = path.join(ROOT, 'src', 'content');

const PATTERNS = [
  /constant[- ]temperature/i,
  /Konstanttemperatur|konstant\p{L}*\s+Temperatur/iu,
  /constante temperatuur/i,
  /temp[eé]rature constante|constante de temp[eé]rature/i,
  /temperatura (?:constante|costante)/i,
  /sta(?:ł|le)\p{L}*\s+temperatur\p{L}*/iu,
  /konstant temperatur/i,
  /sabit s[ıi]cakl[ıi]k/i,
  /(?:постоянн|константн|стабилн)\p{L}*\s+температур/iu,
  /температур\p{L}*\s+(?:постоянн|неизменн)/iu,
  /درجة حرارة ثابتة|ثابتة? الحرارة/iu,
  /σταθερ\p{L}*\s+θερμοκρασ/iu,
  /טמפרטורה קבועה/iu,
  /อุณหภูมิคงที่/iu,
  /nhiệt độ (?:không đổi|ổn định)/iu,
  /suhu (?:konstan|tetap)/iu,
  /(?:항온|온도가 일정)/iu,
  /恒温|恆溫/iu,
  /стабільна температура|постійна температура/iu,
  /тұрақты температура/iu,
  /sabit temperatur|daimi temperatur/i,
  /self[- ]heating|heats itself/i,
];

const SKIP_FILES = new Set(['destructive-testing.yaml', 'factory-lab-tests.yaml']);
const CHAMBER_CONTEXT =
  /chamber|камер|komor|kammer|θάλαμ|komora|комор|غرفة|תא|ห้อง|buồng|챔버|c[aá]mara|chambre|camera|kamer|kabini/i;

function walk(dir, out) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(yaml|yml|mdx|md)$/i.test(entry.name)) out.push(full);
  }
}

const files = [];
walk(PAGES, files);
walk(path.join(CONTENT, 'products'), files);

const hits = [];
for (const file of files) {
  const rel = path.relative(ROOT, file);
  if (SKIP_FILES.has(path.basename(file))) continue;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (CHAMBER_CONTEXT.test(line)) return;
    if (PATTERNS.some((pattern) => pattern.test(line))) {
      hits.push({ file: rel, line: index + 1, text: line.trim().slice(0, 180) });
    }
  });
}

const byFile = new Map();
for (const hit of hits) byFile.set(hit.file, (byFile.get(hit.file) ?? 0) + 1);

const locales = new Set(
  [...byFile.keys()].map((file) => {
    const match = file.match(/src[\\/]data[\\/]pages[\\/]([a-z]{2})[\\/]/);
    return match ? match[1] : 'en';
  })
);

console.log(`[spa-claims] ${hits.length} review item(s) in ${byFile.size} file(s), ${locales.size} locale(s)`);
for (const [file, count] of [...byFile.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15)) {
  console.log(`  ${count.toString().padStart(3)}  ${file}`);
}
for (const hit of hits.slice(0, 8)) {
  console.log(`  e.g. ${hit.file}:${hit.line}  ${hit.text}`);
}

if (process.argv.includes('--strict') && hits.length > 0) {
  console.error('[spa-claims] FAIL (strict mode)');
  process.exit(1);
}

console.log('[spa-claims] report-only: confirm each item with a translator before editing locale copy');
