#!/usr/bin/env tsx
/**
 * Multilingual SKU consistency gate (GEO V3, phase 6).
 *
 * SKU codes, sizes and prices are data, not copy: every localized specs page
 * must expose the same catalog SKUs as the English source, and each localized
 * product family page must expose exactly its family's models.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogFamilies, catalogSkus, getSkusByFamily } from '../src/data/catalog/catalog-index.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const NON_LOCALE_DIRS = new Set([
  'en',
  'llms',
  'internal',
  'keystatic',
  'admin',
  'login',
  'data',
  'images',
  'videos',
  'files',
  'spec-sheets',
  '_astro',
  '.well-known',
  'ai-corpus',
]);

const errors: string[] = [];

if (!fs.existsSync(DIST)) {
  console.error('[sku-locales] FAIL: dist/ not found - run npm run build first');
  process.exit(1);
}

const locales = fs
  .readdirSync(DIST, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !NON_LOCALE_DIRS.has(entry.name) && !entry.name.startsWith('.'))
  .map((entry) => entry.name)
  .filter((name) => fs.existsSync(path.join(DIST, name, 'products', 'specs', 'index.html')));

function readPage(locale: string, route: string): string | null {
  const file = path.join(DIST, locale === 'en' ? '' : locale, route, 'index.html');
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, 'utf8');
}

const FAMILY_PAGES: Array<{ slug: string; familyId: string }> = [
  { slug: 'products/round-blue-drop-stitch-pool', familyId: 'round' },
  { slug: 'products/rectangular-drop-stitch-pool', familyId: 'rect-square' },
  { slug: 'products/hot-tub-round', familyId: 'hot-tub-round' },
  { slug: 'products/hot-tub-square-rect', familyId: 'hot-tub-square-rect' },
];

for (const locale of locales) {
  const specs = readPage(locale, 'products/specs');
  if (!specs) {
    errors.push(`${locale}: missing products/specs page`);
    continue;
  }
  // Prices are formatted with thousands separators; compare on a comma-free copy
  // so a localized page cannot silently change a catalog number.
  const normalizedSpecs = specs.replace(/,/g, '');
  for (const sku of catalogSkus) {
    if (!specs.includes(sku.sku)) errors.push(`${locale}: specs page missing SKU ${sku.sku}`);
    if (!specs.includes(sku.sizeLabel)) {
      errors.push(`${locale}: specs page missing size ${sku.sizeLabel} for ${sku.sku}`);
    }
    if (!normalizedSpecs.includes(sku.price.amountUsd.toFixed(2))) {
      errors.push(`${locale}: specs page missing FOB reference ${sku.price.amountUsd.toFixed(2)} for ${sku.sku}`);
    }
  }

  const qc = readPage(locale, 'quality-control');
  if (!qc) {
    errors.push(`${locale}: missing quality-control page`);
  } else {
    if (!qc.includes('LOT-202611-A08')) errors.push(`${locale}: quality-control missing published campaign lot`);
    if (!qc.includes('SR341220')) errors.push(`${locale}: quality-control missing tested SKU`);
  }

  for (const { slug, familyId } of FAMILY_PAGES) {
    const html = readPage(locale, slug);
    if (!html) {
      errors.push(`${locale}: missing ${slug}`);
      continue;
    }
    const family = catalogFamilies.find((entry) => entry.id === familyId);
    if (!family) continue;
    const normalizedHtml = html.replace(/,/g, '');
    for (const sku of getSkusByFamily(familyId)) {
      if (!html.includes(sku.sku)) errors.push(`${locale}: ${slug} missing SKU ${sku.sku}`);
      if (!html.includes(sku.sizeLabel)) {
        errors.push(`${locale}: ${slug} missing size ${sku.sizeLabel} for ${sku.sku}`);
      }
      if (!normalizedHtml.includes(sku.price.amountUsd.toFixed(2))) {
        errors.push(`${locale}: ${slug} missing FOB reference ${sku.price.amountUsd.toFixed(2)} for ${sku.sku}`);
      }
    }
  }
}

const llmsFullPath = path.join(DIST, 'llms-full.txt');
if (!fs.existsSync(llmsFullPath)) {
  errors.push('dist/llms-full.txt is missing');
} else {
  const llms = fs.readFileSync(llmsFullPath, 'utf8');
  if (!llms.includes('## Standard SKU Catalog')) errors.push('llms-full.txt: Standard SKU Catalog section missing');
  if (!llms.includes('no catalog-wide certification is claimed')) {
    errors.push('llms-full.txt: evidence-scope statement missing');
  }
  for (const sku of catalogSkus) {
    if (!llms.includes('- ' + sku.sku + ' | ')) errors.push('llms-full.txt: missing SKU line ' + sku.sku);
  }
  const catalogSection = llms.slice(llms.indexOf('## Standard SKU Catalog'));
  const skuEvidenceLines = catalogSection
    .split(/\r?\n/)
    .filter((line) => line.startsWith('- ') && line.includes('RPT-FB-QC-20261113'));
  if (skuEvidenceLines.some((line) => !line.startsWith('- SR341220 |'))) {
    errors.push('llms-full.txt: test evidence extended beyond SR341220');
  }
}
if (locales.length === 0) {
  errors.push('no localized specs pages found in dist/');
}

if (errors.length > 0) {
  console.error(`[sku-locales] FAIL (${errors.length} error(s))`);
  for (const error of errors.slice(0, 40)) console.error('  - ' + error);
  process.exit(1);
}

console.log(
  `[sku-locales] PASS (${locales.length} locales x ${catalogSkus.length} SKUs, ${FAMILY_PAGES.length} family pages each)`
);
