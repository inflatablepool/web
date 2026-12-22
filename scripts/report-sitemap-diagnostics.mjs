#!/usr/bin/env node
/**
 * Sitemap / canonical / hreflang diagnostics (P1-E).
 *
 * Reads the built dist/ output and writes an internal report. It does not
 * change sitemaps; it surfaces gaps for review.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const OUT_DIR = path.join(DIST, 'reports');
const SEO_CFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'config', 'seo-suppress.json'), 'utf8'));
const MIN_WORDS = SEO_CFG.minWordsToIndex ?? 400;
const wordCount = (html) => {
  const body = html.split('</head>')[1] || '';
  const text = body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || body;
  return text
    .replace(/<(script|style|nav|header|footer|template|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
};
fs.mkdirSync(OUT_DIR, { recursive: true });

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'reports' || entry.name === 'ai-corpus' || entry.name === '_astro') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name === 'index.html') out.push(full);
  }
}
const pages = [];
walk(DIST, pages);

const canonical = new Map();
const noindex = [];
const lang = new Map();
const alternates = new Map();

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST, path.dirname(file)).replaceAll('\\', '/');
  const normalized = rel === '' ? '/' : `/${rel}/`;

  const can = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1] ?? '';
  if (can) canonical.set(normalized, can);
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) noindex.push(normalized);

  const langCode = /<html[^>]* lang="([^"]+)"/.exec(html)?.[1] ?? '';
  lang.set(normalized, langCode);

  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[2]);
  alternates.set(normalized, alts);
}

// Sitemap URLs
const sitemapUrls = new Set();
for (const name of fs.readdirSync(DIST)) {
  if (!/^sitemap.*\.xml$/.test(name) || name === 'sitemap-index.xml') continue;
  const xml = fs.readFileSync(path.join(DIST, name), 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls.add(new URL(match[1]).pathname);
  }
}

const missingSitemap = [];
const belowThreshold = [];
const foldedDuplicates = [];
const noindexInSitemap = [];
for (const [route, can] of canonical) {
  if (noindex.includes(route)) {
    if (sitemapUrls.has(route)) noindexInSitemap.push(route);
    continue;
  }
  const canPath = new URL(can).pathname;
  if (canPath !== route) {
    foldedDuplicates.push(route);
    continue;
  }
  if (!sitemapUrls.has(route)) {
    const html = fs.readFileSync(path.join(DIST, route.replace(/^\//, ''), 'index.html'), 'utf8');
    if (wordCount(html) < MIN_WORDS) belowThreshold.push(route);
    else missingSitemap.push(route);
  }
}

const staleSitemap = [...sitemapUrls].filter((url) => !canonical.has(url) && !/\.[a-z0-9]{2,5}$/i.test(url));

const hreflangBroken = [];
for (const [route, alts] of alternates) {
  for (const alt of alts) {
    const altPath = new URL(alt).pathname;
    if (!canonical.has(altPath) && !/\.(xml|txt|json|pdf)$/i.test(altPath)) {
      hreflangBroken.push(`${route} -> ${altPath}`);
    }
  }
}

const report = [
  '# Sitemap, canonical and hreflang diagnostics',
  '',
  `Generated: ${new Date().toISOString()}`,
  '',
  `- HTML pages: ${pages.length}`,
  `- Pages with canonical: ${canonical.size}`,
  `- Noindex pages: ${noindex.length}`,
  `- Sitemap URLs: ${sitemapUrls.size}`,
  `- Indexable self-canonical pages missing from sitemap: ${missingSitemap.length}`,
  `- Folded duplicate pages (canonical points elsewhere): ${foldedDuplicates.length}`,
  `- Below ${MIN_WORDS}-word sitemap threshold (intentionally excluded): ${belowThreshold.length}`,
  `- Sitemap URLs without a built page: ${staleSitemap.length}`,
  `- Noindex pages present in sitemap: ${noindexInSitemap.length}`,
  `- Broken hreflang alternates: ${hreflangBroken.length}`,
  '',
  '## Indexable pages missing from sitemap',
  ...missingSitemap.slice(0, 100).map((url) => `- ${url}`),
  missingSitemap.length > 100 ? `- … ${missingSitemap.length - 100} more` : '',
  '',
  '## Sitemap URLs without a built page',
  ...staleSitemap.slice(0, 100).map((url) => `- ${url}`),
  staleSitemap.length > 100 ? `- … ${staleSitemap.length - 100} more` : '',
  '',
  '## Broken hreflang alternates',
  ...hreflangBroken.slice(0, 100).map((entry) => `- ${entry}`),
  hreflangBroken.length > 100 ? `- … ${hreflangBroken.length - 100} more` : '',
  '',
].join('\n');

fs.writeFileSync(path.join(OUT_DIR, 'sitemap-diagnostics.md'), report, 'utf8');
console.log(
  `[report:sitemap] pages ${pages.length}, canonical ${canonical.size}, folded ${foldedDuplicates.length}, sitemap ${sitemapUrls.size}, missing ${missingSitemap.length}, below-threshold ${belowThreshold.length}, stale ${staleSitemap.length}, noindex-in-sitemap ${noindexInSitemap.length}, hreflang-broken ${hreflangBroken.length}`
);
