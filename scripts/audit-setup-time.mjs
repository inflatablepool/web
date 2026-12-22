#!/usr/bin/env node
/**
 * Setup-time consistency audit.
 *
 * The site standard is: 5–15 minutes inflation, 15–30 minutes positioning and
 * setup, filling time stated separately. This gate blocks the old conflicting
 * claims ("under 30 minutes", "under 10 minutes", "5 to 10 minutes",
 * "minutes-to-an-hour") in every language.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PATTERNS = [
  /\bunder\s+(?:10|30)\s+minutes\b/i,
  /\b5\s*to\s*10\s+minutes\b/i,
  /\bminutes-to-an-hour\b/i,
  /in weniger als 30 Minuten/i,
  /in minder dan 30 minuten/i,
  /en moins de 30 minutes/i,
  /en menos de 30 minutos/i,
  /in meno di 30 minuti/i,
  /em menos de 30 minutos/i,
  /på under 30 min(?:utter|uter)/i,
  /w czasie krótszym niż 30 minut/i,
  /менее чем за 30 минут/i,
  /менш ніж за 30 хвилин/i,
  /за по-малко от 30 минути/i,
  /za méně než 30 minut/i,
  /za menej ako 30 minút/i,
  /za manje od 30 minuta/i,
  /v manj kot 30 minutah/i,
  /за мање од 30 минута/i,
  /în mai puțin de 30 de minute/i,
  /(?<!15–)30 perc alatt/i,
  /30 dakikadan kısa sürede/i,
  /30 dəqiqədən az/i,
  /30 daqiqadan kamroq/i,
  /30 минуттан аз/i,
  /vähem kui 30 minutiga/i,
  /alle 30 minuutissa/i,
  /mazāk nekā 30 minūtēs/i,
  /mažiau nei 30 minučių/i,
  /kurang dari 30 menit/i,
  /kurang daripada 30 minit/i,
  /wala pang 30 minuto/i,
  /أقل من 30 دقيقة/u,
  /פחות מ-30 דקות/u,
  /کمتر از 30 دقیقه/u,
];

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(yaml|yml|mdx|md)$/i.test(entry.name)) files.push(full);
  }
}
walk(path.join(ROOT, 'src', 'data', 'pages'));
walk(path.join(ROOT, 'src', 'content', 'products'));
files.push(path.join(ROOT, 'src', 'lib', 'seo', 'brand-os.ts'));

const hits = [];
for (const file of files) {
  const before = fs.readFileSync(file, 'utf8');
  before.split(/\r?\n/).forEach((line, index) => {
    if (PATTERNS.some((pattern) => pattern.test(line))) {
      hits.push(`${path.relative(ROOT, file)}:${index + 1} ${line.trim().slice(0, 140)}`);
    }
  });
}

if (hits.length > 0) {
  console.error(`[setup-time] FAIL (${hits.length} conflicting claim(s))`);
  for (const hit of hits.slice(0, 30)) console.error('  - ' + hit);
  process.exit(1);
}

console.log('[setup-time] PASS (5–15 min inflation / 15–30 min setup wording only)');
