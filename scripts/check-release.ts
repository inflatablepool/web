#!/usr/bin/env tsx
/**
 * Release artifact gate (GEO V3, release acceptance).
 *
 * Verifies the deployable output after the full build chain: sitemaps,
 * merchant feed, AI corpus, llms map, CMS/admin routes and robots policy.
 * Runs as the last step of `npm run build`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogSkus } from '../src/data/catalog/catalog-index.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const errors: string[] = [];

function read(rel: string): string | null {
  const file = path.join(DIST, rel);
  if (!fs.existsSync(file)) {
    errors.push(`missing artifact: dist/${rel}`);
    return null;
  }
  return fs.readFileSync(file, 'utf8');
}

// 1) Sitemaps
const sitemapIndex = read('sitemap-index.xml');
if (sitemapIndex) {
  const maps = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (maps.length < 5) errors.push(`sitemap-index lists only ${maps.length} sitemaps`);
  let urlCount = 0;
  for (const url of maps) {
    const name = url.split('/').pop() ?? '';
    const xml = read(name);
    if (xml) urlCount += (xml.match(/<url>/g) ?? []).length;
  }
  if (urlCount < 2000) errors.push(`sitemaps contain only ${urlCount} URLs (expected 2000+)`);
}

// 2) Merchant feed
const feed = read('merchant-feed.xml');
if (feed) {
  const items = (feed.match(/<item>/g) ?? []).length;
  if (items === 0) errors.push('merchant-feed.xml has no items');
  const itemBlocks = feed.split('<item>').slice(1);
  for (const block of itemBlocks) {
    if (!block.includes('<g:price>')) errors.push('merchant feed item without g:price');
    if (!block.includes('<g:image_link>')) errors.push('merchant feed item without g:image_link');
  }
}

// 3) AI corpus
const manifest = read('ai-corpus.json');
if (manifest) {
  const parsed = JSON.parse(manifest) as { locales?: Array<{ locale?: string; chunks?: number }> };
  const locales = Array.isArray(parsed.locales) ? parsed.locales : [];
  if (locales.length < 30) errors.push(`ai-corpus.json lists ${locales.length} locales (expected 30+)`);
  for (const locale of locales) {
    const name = String(locale.locale ?? '');
    if (!name) continue;
    const corpus = read(path.join('ai-corpus', `${name}.json`));
    if (corpus && !corpus.includes('"chunks"')) errors.push(`ai-corpus/${name}.json has no chunks`);
  }
}

// 4) llms site map
const llms = read('llms-full.txt');
if (llms) {
  if (!llms.includes('## Standard SKU Catalog')) errors.push('llms-full.txt lacks the SKU catalog section');
  const missingSku = catalogSkus.filter((sku) => !llms.includes(`- ${sku.sku} | `));
  if (missingSku.length > 0) errors.push(`llms-full.txt missing ${missingSku.length} SKU lines`);
}

// 5) CMS / admin / auth routes
for (const route of ['keystatic/index.html', 'admin/index.html', 'login/index.html', 'search/index.html']) {
  if (!fs.existsSync(path.join(DIST, route))) errors.push(`missing route: dist/${route}`);
}

// 6) robots policy
const robots = read('robots.txt');
if (robots) {
  if (!robots.includes('Sitemap:')) errors.push('robots.txt has no Sitemap directive');
  if (!/Disallow:\s*\/admin/i.test(robots)) errors.push('robots.txt does not disallow /admin');
}

if (errors.length > 0) {
  console.error(`[release] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(
  `[release] PASS (sitemaps + ${catalogSkus.length} SKUs in llms + merchant feed + AI corpus + CMS/admin/auth routes + robots)`
);
