#!/usr/bin/env node
/**
 * Product claim gate (GEO V3, P0).
 *
 * Fails the build when published copy:
 *  1. still makes catalog-wide certification claims for product standards;
 *  2. mentions a product standard without stating model/scope applicability;
 *  3. uses a wildcard SKU scope;
 *  4. marks a product standard as verified without evidence.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SCAN_FILES = [];
const SCAN_DIRS = [path.join(ROOT, 'src', 'data', 'pages'), path.join(ROOT, 'src', 'content', 'products')];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(yaml|yml|mdx|md)$/i.test(entry.name)) SCAN_FILES.push(full);
  }
}
SCAN_DIRS.forEach(walk);
SCAN_FILES.push(path.join(ROOT, 'src', 'lib', 'seo', 'brand-os.ts'));

const STANDARD_MENTION = /(EN\s*16582|ASTM\s*F2666|ANSI\/PHTA)/i;
const SCOPE_MARKERS =
  /(applicab|per[- ]model|per[- ]sku|model-specific|model level|model-level|pending|not assessed|not_assessed|scope|certification center)/i;
const BLANKET_PATTERNS = [
  /\ball\s+(?:inflatable pool factory|aquafarer)?\s*products?\s+(?:pass|passes|passed|meet|meets|comply)/i,
  /\bevery\s+(?:inflatable pool factory|aquafarer)?\s*product\s+(?:passes|meets|complies)/i,
  /products?\s+pass(?:es|ed)?[^.\n]*EN\s*16582/i,
  /胁褋懈褔泻懈\s+锌褉芯写褍泻褌懈[^.\n]*EN\s*16582/i,
  /胁褋械\s+锌褉芯写褍泻褌褘[^.\n]*EN\s*16582/i,
  /褍褋褨\s+锌褉芯写褍泻褌懈[^.\n]*EN\s*16582/i,
  /todos\s+los\s+productos[^.\n]*EN\s*16582/i,
  /tutti\s+i\s+prodotti[^.\n]*EN\s*16582/i,
  /tous\s+les\s+produits[^.\n]*EN\s*16582/i,
  /(?:alle|alla)\s+(?:produkte|producten|produkter|produkter|produkty)[^.\n]*EN\s*16582/i,
];

const errors = [];

for (const file of SCAN_FILES) {
  const rel = path.relative(ROOT, file);
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const pattern of BLANKET_PATTERNS) {
      if (pattern.test(line)) {
        errors.push(`${rel}:${index + 1} catalog-wide certification claim: ${line.trim().slice(0, 160)}`);
      }
    }
    const isBareStandardOption =
      /^\s*-\s*["']?(?:EN 16582(?:\/-?\d+)?|ASTM F2666(?:-\d+)?|ANSI\/PHTA(?:-?\d+)?|CE \/ UKCA)(?:\s*(?:,|&|and)\s*(?:EN 16582(?:\/-?\d+)?|ASTM F2666(?:-\d+)?|ANSI\/PHTA(?:-?\d+)?))*["']?$/.test(
        line
      );
    const isLabelOrListLine = /^\s*(?:-\s*)?(?:item|q|claim|value|title|label|standards?)\s*:/i.test(line);
    if (STANDARD_MENTION.test(line) && !line.trim().endsWith(':') && !isLabelOrListLine && !isBareStandardOption) {
      if (!SCOPE_MARKERS.test(line)) {
        errors.push(
          `${rel}:${index + 1} standard mentioned without model/scope qualifier: ${line.trim().slice(0, 160)}`
        );
      }
    }
  });
}

const claimsFile = path.join(ROOT, 'src', 'data', 'compliance', 'product-claims.ts');
const claims = fs.readFileSync(claimsFile, 'utf8');
if (/skuIds:\s*\[\s*['"`]ALL['"`]\s*\]/i.test(claims)) {
  errors.push('product-claims.ts: wildcard SKU scope is not allowed');
}
const standardsFile = path.join(ROOT, 'src', 'data', 'compliance', 'standards.ts');
const standards = fs.readFileSync(standardsFile, 'utf8');
if (/status:\s*'verified'/.test(standards)) {
  errors.push('standards.ts: a standard is marked verified without model-level evidence');
}

if (errors.length > 0) {
  console.error(`[product-claims] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(
  `[product-claims] PASS (${SCAN_FILES.length} files, ${SCAN_FILES.reduce((n, f) => n + fs.readFileSync(f, 'utf8').split(/\r?\n/).length, 0)} lines scanned)`
);
