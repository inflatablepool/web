#!/usr/bin/env node
/**
 * Product copy gate (GEO V3, phase 3/6).
 *
 * Blocks absolute or unverifiable marketing claims in the English source and
 * reports weaker risk items for review. Localized copy is handled separately by
 * audit-spa-claims because compliance wording needs a human translator.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const FILES = [];
const ENGLISH_PAGE_DIR = path.join(ROOT, 'src', 'data', 'pages');
for (const entry of fs.readdirSync(ENGLISH_PAGE_DIR, { withFileTypes: true })) {
  if (entry.isFile() && /\.(yaml|yml)$/i.test(entry.name)) FILES.push(path.join(ENGLISH_PAGE_DIR, entry.name));
}
const productsDir = path.join(ROOT, 'src', 'content', 'products');
for (const entry of fs.readdirSync(productsDir, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.mdx')) FILES.push(path.join(productsDir, entry.name));
}
FILES.push(
  path.join(ROOT, 'src', 'lib', 'seo', 'brand-os.ts'),
  path.join(ROOT, 'src', 'data', 'product-business-data.ts'),
  path.join(ROOT, 'src', 'data', 'product-texts.ts'),
  path.join(ROOT, 'src', 'data', 'pool-catalog.ts'),
  path.join(ROOT, 'src', 'data', 'products.ts')
);

const BLOCKING = [
  { pattern: /no permits/i, hint: 'replace with "local requirements must be checked"' },
  { pattern: /no bulging|no sagging/i, hint: 'replace with "designed to maintain the specified wall geometry"' },
  { pattern: /rigid like a hard-sided pool/i, hint: 'replace with "self-supporting inflatable wall construction"' },
  {
    pattern: /survives? (?:full )?summer seasons?/i,
    hint: 'replace with model-specific outdoor-use and care guidance',
  },
  { pattern: /4[–-]5 PSI for all models|all models[^.\n]{0,30}4[–-]5 PSI/i, hint: 'use model-specific pressure' },
  { pattern: /self[- ]heating|heats? itself/i, hint: 'SPA tubs are heated by external equipment only' },
  {
    pattern: /under\s+(?:10|30)\s+minutes|5\s*to\s*10\s+minutes|minutes-to-an-hour/i,
    hint: 'use 5–15 minutes inflation + 15–30 minutes setup and state filling separately',
  },
  {
    pattern: /all (?:inflatable pool factory )?products (?:are )?certified/i,
    hint: 'remove catalog-wide certification claims',
  },
];

const REVIEW = [{ pattern: /UV[- ]resistant/i, hint: 'weaken to "UV-stabilised options" or cite the test report' }];

const errors = [];
const warnings = [];

for (const file of FILES) {
  if (!fs.existsSync(file)) continue;
  const rel = path.relative(ROOT, file);
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const rule of BLOCKING) {
      if (rule.pattern.test(line)) {
        errors.push(`${rel}:${index + 1} ${rule.pattern} -> ${rule.hint}`);
      }
    }
    for (const rule of REVIEW) {
      if (rule.pattern.test(line)) warnings.push(`${rel}:${index + 1} ${rule.pattern} -> ${rule.hint}`);
    }
  });
}

if (warnings.length > 0) {
  console.log(`[product-copy] ${warnings.length} review item(s)`);
  for (const warning of warnings.slice(0, 10)) console.log('  - ' + warning);
}

if (errors.length > 0) {
  console.error(`[product-copy] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(`[product-copy] PASS (${FILES.length} English source files, ${warnings.length} review item(s))`);
