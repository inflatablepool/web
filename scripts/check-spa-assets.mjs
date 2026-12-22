#!/usr/bin/env node
/**
 * SPA content gate (P0-C).
 *
 * Ensures SPA products use insulated drop-stitch positioning and only approved
 * SPA imagery — no rectangular pool photos in SPA galleries.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PRODUCTS = path.join(ROOT, 'src', 'content', 'products');
const files = fs.readdirSync(PRODUCTS).filter((name) => /^hot-tub-.*\.mdx$/i.test(name));

const errors = [];
for (const name of files) {
  const file = path.join(PRODUCTS, name);
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);

  const title = /^title:\s*(.+)$/m.exec(text)?.[1] ?? '';
  if (!/Insulated Drop Stitch/i.test(title)) {
    errors.push(`${rel}: title should be an insulated drop-stitch SPA name, got "${title}"`);
  }

  const gallery = [...text.matchAll(/^ {2}- url:\s*(\S+)$/gm)].map((match) => match[1]);
  if (gallery.length === 0) errors.push(`${rel}: gallery is empty`);
  for (const url of gallery) {
    const base = path.basename(url).toLowerCase();
    if (!base.includes('hot-tub') && !base.includes('spa')) {
      errors.push(`${rel}: gallery image is not approved SPA imagery: ${url}`);
    }
  }

  if (/constant[- ]temperature|self[- ]heating/i.test(text)) {
    errors.push(`${rel}: constant-temperature/self-heating wording remains`);
  }
  if (!/external heater|external heating/i.test(text)) {
    errors.push(`${rel}: copy should state that heating requires external equipment`);
  }
}

if (errors.length > 0) {
  console.error(`[spa-content] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(`[spa-content] PASS (${files.length} SPA products, approved imagery, external-heating wording)`);
