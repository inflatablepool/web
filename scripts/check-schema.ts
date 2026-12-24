#!/usr/bin/env tsx
/**
 * Structured-data gate (GEO V3, phase 3).
 *
 * Runs against the built `dist/` output:
 *  - product family pages must publish a ProductGroup whose variants match the
 *    catalog SKUs for that family;
 *  - the destructive-testing results page must publish a Dataset scoped to the
 *    tested model, lot and campaign.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogSkus, getCatalogFamily, getSkusByFamily } from '../src/data/catalog/catalog-index.ts';
import { FB_DSP_400_CAMPAIGN, FB_DSP_400_REPORT } from '../src/data/compliance/test-reports.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const errors: string[] = [];

const FAMILY_PAGES: Array<{ slug: string; familyId: string }> = [
  { slug: 'products/round-blue-drop-stitch-pool', familyId: 'round' },
  { slug: 'products/rectangular-drop-stitch-pool', familyId: 'rect-square' },
  { slug: 'products/hot-tub-round', familyId: 'hot-tub-round' },
  { slug: 'products/hot-tub-square-rect', familyId: 'hot-tub-square-rect' },
];

function readPage(route: string): string | null {
  const file = path.join(DIST, route, 'index.html');
  if (!fs.existsSync(file)) {
    errors.push(`missing built page: ${route}`);
    return null;
  }
  return fs.readFileSync(file, 'utf8');
}

if (!fs.existsSync(DIST)) {
  console.error('[schema] FAIL: dist/ not found - run npm run build first');
  process.exit(1);
}

for (const { slug, familyId } of FAMILY_PAGES) {
  const html = readPage(slug);
  if (!html) continue;
  if (!html.includes('"ProductGroup"')) {
    errors.push(`${slug}: no ProductGroup node in JSON-LD`);
  }
  const family = getCatalogFamily(familyId);
  if (!family) {
    errors.push(`${slug}: unknown catalog family ${familyId}`);
    continue;
  }
  for (const sku of getSkusByFamily(familyId)) {
    if (!html.includes(`"sku":"${sku.sku}"`)) {
      errors.push(`${slug}: catalog SKU ${sku.sku} missing from ProductGroup variants`);
    }
  }
}

const specsHtml = readPage('products/specs');
if (specsHtml) {
  if (!specsHtml.includes('"CollectionPage"')) errors.push('specs page: no CollectionPage node');
  if (!specsHtml.includes('"numberOfItems":' + catalogSkus.length)) {
    errors.push('specs page: ItemList numberOfItems does not match the catalog');
  }
  for (const sku of catalogSkus) {
    if (!specsHtml.includes('"sku":"' + sku.sku + '"')) errors.push('specs page: ItemList missing SKU ' + sku.sku);
  }
}
// LOCALIZED_SCHEMA: every eligible localized product-family page must publish
// a ProductGroup with the same variants and a self-referential canonical.
const NON_LOCALE_DIRS = new Set([
  'en',
  'llms',
  'internal',
  'keystatic',
  'admin',
  'login',
  'register',
  'data',
  'images',
  'videos',
  'files',
  'spec-sheets',
  '_astro',
  '.well-known',
  'ai-corpus',
  'reports',
]);
const localeDirs = fs
  .readdirSync(DIST, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !NON_LOCALE_DIRS.has(entry.name) && !entry.name.startsWith('.'))
  .map((entry) => entry.name)
  .filter((name) => fs.existsSync(path.join(DIST, name, 'products', 'specs', 'index.html')));

let foldedLocalized = 0;
for (const locale of localeDirs) {
  for (const { slug, familyId } of FAMILY_PAGES) {
    const file = path.join(DIST, locale, slug, 'index.html');
    if (!fs.existsSync(file)) {
      errors.push(`${locale}: missing localized ${slug}`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1] ?? '';
    // Pages folded to the EN canonical are not eligible localized routes.
    if (!canonical.includes(`/${locale}/`)) {
      foldedLocalized += 1;
      continue;
    }
    if (!html.includes('"ProductGroup"')) errors.push(`${locale}/${slug}: no ProductGroup node`);
    const family = getCatalogFamily(familyId);
    if (!family) continue;
    for (const sku of getSkusByFamily(familyId)) {
      if (!html.includes(`"sku":"${sku.sku}"`)) {
        errors.push(`${locale}/${slug}: missing variant ${sku.sku}`);
      }
    }
    const lang = /<html[^>]* lang="([^"]+)"/.exec(html)?.[1] ?? '';
    if (!lang.toLowerCase().startsWith(locale)) {
      errors.push(`${locale}/${slug}: html lang "${lang}" does not match locale`);
    }
  }
}

const resultsHtml = readPage('quality-control/destructive-testing/results');
if (resultsHtml) {
  if (!resultsHtml.includes('"Dataset"')) errors.push('results page: no Dataset node');
  if (!resultsHtml.includes(FB_DSP_400_CAMPAIGN.id)) errors.push('results page: Dataset missing campaign id');
  if (!resultsHtml.includes(FB_DSP_400_CAMPAIGN.skuId)) errors.push('results page: Dataset missing tested SKU');
  if (!resultsHtml.includes(FB_DSP_400_REPORT.lotNumber)) errors.push('results page: Dataset missing lot number');
}

function parseLdNodes(html: string): Array<Record<string, unknown>> {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
    (match) => match[1]
  );
  const nodes: Array<Record<string, unknown>> = [];
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block) as Record<string, unknown>;
      const graph = parsed['@graph'];
      if (Array.isArray(graph)) nodes.push(...(graph as Array<Record<string, unknown>>));
      else nodes.push(parsed);
    } catch {
      errors.push(`unparsable JSON-LD block: ${String(block).slice(0, 60)}`);
    }
  }
  return nodes;
}

function typesOf(node: Record<string, unknown>): string[] {
  const value = node['@type'];
  return Array.isArray(value) ? value.map(String) : [String(value)];
}

const AUDIT_PAGES: Array<{ route: string; label: string }> = [
  { route: '', label: 'home' },
  { route: 'products/compare', label: 'compare' },
  { route: 'products/specs', label: 'specs' },
  ...FAMILY_PAGES.map((page) => ({ route: page.slug, label: page.slug })),
];

for (const page of AUDIT_PAGES) {
  const html = readPage(page.route);
  if (!html) continue;
  const nodes = parseLdNodes(html);
  const namedOrgs = nodes.filter((node) => typesOf(node).includes('Organization') && Boolean(node.name));
  if (namedOrgs.length !== 1) {
    errors.push(`${page.label}: expected exactly one Organization node, found ${namedOrgs.length}`);
  }
  const fabricatedSocialProof = nodes.filter((node) =>
    typesOf(node).some((type) => type === 'AggregateRating' || type === 'Review')
  );
  if (fabricatedSocialProof.length > 0) {
    errors.push(`${page.label}: AggregateRating/Review nodes are not supported by published evidence`);
  }
}

if (resultsHtml) {
  const resultsNodes = parseLdNodes(resultsHtml);
  const datasets = resultsNodes.filter((node) => typesOf(node).includes('Dataset'));
  if (datasets.length !== 1) {
    errors.push(`results page: expected exactly one Dataset node, found ${datasets.length}`);
  } else if (
    datasets[0]['@id'] !== 'https://inflatablepoolfactory.com/quality-control/destructive-testing/results/#dataset'
  ) {
    errors.push('results page: Dataset @id is not the published stable anchor');
  }
}

// SKU graph relations: every catalog product must link to its family group and
// the organization, and only the tested model may link to the published Dataset.
if (specsHtml) {
  const specsNodes = parseLdNodes(specsHtml);
  const collection = specsNodes.find((node) => typesOf(node).includes('CollectionPage'));
  const mainEntity = collection?.mainEntity as Record<string, unknown> | undefined;
  const listItems = Array.isArray(mainEntity?.itemListElement)
    ? (mainEntity?.itemListElement as Array<Record<string, unknown>>)
    : [];
  if (listItems.length !== catalogSkus.length) {
    errors.push(`specs page: ItemList has ${listItems.length} entries, expected ${catalogSkus.length}`);
  }
  for (const entry of listItems) {
    const product = entry.item as Record<string, unknown> | undefined;
    if (!product) continue;
    const sku = String(product.sku ?? '');
    const variantOf = product.isVariantOf as Record<string, unknown> | undefined;
    const manufacturer = product.manufacturer as Record<string, unknown> | undefined;
    if (!String(variantOf?.['@id'] ?? '').includes('#product-group')) {
      errors.push(`specs page: SKU ${sku} is not linked to a product group`);
    }
    if (!String(manufacturer?.['@id'] ?? '').endsWith('#organization')) {
      errors.push(`specs page: SKU ${sku} is not linked to the organization`);
    }
    const hasEvidenceLink = Array.isArray(product.subjectOf);
    if (sku === 'SR341220' && !hasEvidenceLink) {
      errors.push('specs page: SR341220 is missing its Dataset evidence link');
    }
    if (sku !== 'SR341220' && hasEvidenceLink) {
      errors.push(`specs page: SKU ${sku} links to type-test evidence it does not have`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[schema] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(
  `[schema] PASS (${FAMILY_PAGES.length} EN ProductGroups, ${localeDirs.length} locales audited, ${foldedLocalized} folded pages skipped, Dataset for ${FB_DSP_400_CAMPAIGN.skuId}/${FB_DSP_400_CAMPAIGN.lotNumber})`
);
