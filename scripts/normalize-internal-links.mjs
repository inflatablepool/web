// Post-build step: normalize site-internal link targets in dist HTML to their
// canonical trailing-slash form.
//
// Why: Cloudflare Pages serves directory pages at `/path/` and answers the
// slash-less `/path` with a 308. Data-driven links (navigation.yaml, page YAML
// CTAs, widget defaults) are written without the slash, so every such click
// costs one wasted round-trip ("duplicate invalid request"). The sitemap,
// canonical and hreflang URLs are already slash-ful — this step aligns the
// in-page links with them.
//
// Safety: a URL is only rewritten when `dist/<path>/index.html` actually
// exists, so no link ever changes target. Query strings and fragments are
// preserved; files (anything with an extension) and /api/, /cdn-cgi/, asset
// and worker-only prefixes are skipped.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');

const SKIP_PREFIXES = [
  '/api/',
  '/cdn-cgi/',
  '/_astro/',
  '/keystatic',
  '/admin',
  '/spec-sheets/',
  '/ai-corpus/',
  '/videos/',
  '/images/',
  '/files/',
  '/data/',
];

const SITE_ORIGIN = 'https://inflatablepoolfactory.com';

function walkHtml(dir, out) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
}

function pageExists(urlPath) {
  const clean = urlPath.replace(/\/+$/, '');
  if (!clean) return existsSync(path.join(DIST, 'index.html'));
  const candidates = [clean];
  try {
    const decoded = decodeURIComponent(clean);
    if (decoded !== clean) candidates.push(decoded);
  } catch {
    /* malformed encoding — skip */
  }
  for (const c of candidates) {
    if (existsSync(path.join(DIST, c, 'index.html'))) return true;
  }
  return false;
}

function shouldNormalize(raw) {
  if (!raw || !raw.startsWith('/')) return false;
  if (raw.startsWith('//')) return false; // protocol-relative
  const p = raw.split(/[?#]/, 1)[0];
  if (!p || p === '/') return false;
  if (p.endsWith('/')) return false;
  const last = p.split('/').pop();
  if (last.includes('.')) return false; // file-like (rss.xml, sitemap.xml, fonts…)
  if (SKIP_PREFIXES.some((pre) => p.startsWith(pre))) return false;
  return true;
}

function normalizeValue(raw) {
  const cut = Math.min(...[raw.indexOf('?'), raw.indexOf('#')].filter((i) => i >= 0).concat(raw.length));
  const p = raw.slice(0, cut);
  const suffix = raw.slice(cut);
  if (!shouldNormalize(p)) return null;
  if (!pageExists(p)) return null;
  return `${p}/${suffix}`;
}

function main() {
  if (!existsSync(DIST)) {
    console.error('[normalize-links] dist/ not found — run after astro build');
    process.exit(1);
  }
  const files = [];
  walkHtml(DIST, files);

  // href="..." and action="..." with a site-absolute path, or an absolute URL
  // on the site origin. Single-quoted variants are not emitted by this stack.
  const RE = /((?:href|action)=")(\/[^"]*)(")/g;
  const RE_ABS = new RegExp(`((?:href|action)=")(${SITE_ORIGIN}(/[^"]*))(")`, 'g');

  let filesChanged = 0;
  let rewrites = 0;
  const samples = [];

  for (const file of files) {
    let html = readFileSync(file, 'utf8');
    let count = 0;

    html = html.replace(RE, (m, pre, val, post) => {
      const next = normalizeValue(val);
      if (!next || next === val) return m;
      count++;
      if (samples.length < 12) samples.push(`${val} -> ${next}`);
      return `${pre}${next}${post}`;
    });

    html = html.replace(RE_ABS, (m, pre, origin, val, post) => {
      const next = normalizeValue(val);
      if (!next || next === val) return m;
      count++;
      if (samples.length < 12) samples.push(`${val} -> ${next}`);
      return `${pre}${origin}${next}${post}`;
    });

    if (count > 0) {
      writeFileSync(file, html, 'utf8');
      filesChanged++;
      rewrites += count;
    }
  }

  console.log(
    `[normalize-links] ${files.length} HTML files scanned, ${filesChanged} changed, ${rewrites} links normalized`
  );
  for (const s of samples) console.log('  ' + s);
}

main();
