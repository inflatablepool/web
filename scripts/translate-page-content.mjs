#!/usr/bin/env node
/**
 * Translate a page-content YAML into all enabled site languages.
 *
 * Usage: node scripts/translate-page-content.mjs <page> [--force]
 *
 * Source:  src/data/pages/<page>.yaml
 * Output:  src/data/pages/<lang>/<page>.yaml
 * Cache:   .cache/<page>-l10n-cache.json (gitignored)
 *
 * Only human-readable strings are translated. Keys such as href/icon/step and
 * values beginning with "/", "http", "mailto:" or "tabler:" are preserved.
 * Brand and technical terms are protected with numeric tokens so machine
 * translation cannot alter them.
 */
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const PAGE = process.argv[2];
if (!PAGE) {
  console.error('usage: node scripts/translate-page-content.mjs <page> [--force]');
  process.exit(2);
}

const ROOT = process.cwd();
const EN_PATH = path.join(ROOT, 'src/data/pages', `${PAGE}.yaml`);
const FORCE = process.argv.includes('--force');
const LANGS = [
  'de',
  'fr',
  'es',
  'it',
  'pt',
  'nl',
  'sv',
  'no',
  'pl',
  'da',
  'fi',
  'ru',
  'cs',
  'ar',
  'el',
  'th',
  'hr',
  'tl',
  'hu',
  'ro',
  'sk',
  'bg',
  'sl',
  'sr',
  'tr',
  'id',
  'he',
  'ms',
  'lt',
  'lv',
  'et',
  'kk',
  'uz',
  'uk',
  'az',
  'fa',
];
const CACHE_FILE = path.join(ROOT, '.cache', `${PAGE}-l10n-cache.json`);
const SKIP_KEYS = new Set([
  'href',
  'icon',
  'variant',
  'id',
  'step',
  'slug',
  'publishDate',
  'tags',
  'series',
  'relatedGuides',
  'updateDate',
  'readMinutes',
  'cluster',
  'kind',
  'status',
  'reference',
]);
const BATCH = 24;
const MAX_CHARS = 4500;

let cache = {};
try {
  if (fs.existsSync(CACHE_FILE)) cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
} catch {
  // cache is optional
}
fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const TOKENS = {
  Q101Q: 'Inflatable Pool Factory',
  Q102Q: 'OEM/ODM',
  Q103Q: 'Drop-Stitch',
  Q104Q: 'FOB Qingdao',
  Q105Q: 'PVC',
  Q106Q: 'T/T',
  Q107Q: 'CNC',
  Q108Q: 'AQL',
  Q109Q: 'SGS / BV / TÜV',
  Q110Q: 'NDA',
  Q111Q: 'CIF',
  Q112Q: 'DDP',
  Q113Q: 'L/C',
  Q114Q: 'EVA',
  Q115Q: 'FS-12C',
  Q116Q: '20GP/40HQ',
  Q117Q: 'PSI',
  Q118Q: 'FRP',
  Q119Q: 'EN 16582-1',
  Q120Q: 'EN 16582-3',
  Q121Q: 'ASTM F2666-26',
  Q122Q: 'ANSI/PHTA/ICC-4',
  Q123Q: '1.5×',
  Q124Q: '−18°C',
  Q125Q: '55°C',
  Q126Q: '150 kg',
  Q127Q: 'WI-QC-DS-2026-001',
  Q128Q: '38 mm',
  Q129Q: '10,810 L',
  Q130Q: '3.18×',
  Q131Q: '5.6°',
  Q132Q: '10°',
  Q133Q: '25.4 PSI',
  Q134Q: '110%',
};
const PROTECT = [
  [/Inflatable Pool Factory/g, 'Q101Q'],
  [/OEM\/ODM/g, 'Q102Q'],
  [/Drop[- ]Stitch/gi, 'Q103Q'],
  [/FOB Qingdao/g, 'Q104Q'],
  [/\bPVC\b/g, 'Q105Q'],
  [/\bT\/T\b/g, 'Q106Q'],
  [/\bCNC\b/g, 'Q107Q'],
  [/\bAQL\b/g, 'Q108Q'],
  [/SGS \/ BV \/ TÜV/g, 'Q109Q'],
  [/\bNDA\b/g, 'Q110Q'],
  [/\bCIF\b/g, 'Q111Q'],
  [/\bDDP\b/g, 'Q112Q'],
  [/\bL\/C\b/g, 'Q113Q'],
  [/\bEVA\b/g, 'Q114Q'],
  [/FS-12C/g, 'Q115Q'],
  [/20GP\/40HQ/g, 'Q116Q'],
  [/\bPSI\b/g, 'Q117Q'],
  [/\bFRP\b/g, 'Q118Q'],
  [/EN 16582-1/g, 'Q119Q'],
  [/EN 16582-3/g, 'Q120Q'],
  [/ASTM F2666-26/g, 'Q121Q'],
  [/ANSI\/PHTA\/ICC-4/g, 'Q122Q'],
  [/1\.5×/g, 'Q123Q'],
  [/[−-]18°C/g, 'Q124Q'],
  [/55°C/g, 'Q125Q'],
  [/150 kg/g, 'Q126Q'],
  [/WI-QC-DS-2026-001/g, 'Q127Q'],
  [/38 mm/g, 'Q128Q'],
  [/10,810 L/g, 'Q129Q'],
  [/3\.18×/g, 'Q130Q'],
  [/5\.6°/g, 'Q131Q'],
  [/10°/g, 'Q132Q'],
  [/25\.4 PSI/g, 'Q133Q'],
  [/110%/g, 'Q134Q'],
];

function protect(text) {
  let out = text;
  for (const [pattern, token] of PROTECT) out = out.replace(pattern, token);
  return out;
}

function restore(text) {
  let out = text;
  for (const [token, value] of Object.entries(TOKENS)) {
    out = out.replace(new RegExp(token, 'gi'), value);
  }
  return out;
}

function shouldTranslate(key, value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length < 2) return false;
  if (SKIP_KEYS.has(key)) return false;
  if (trimmed.startsWith('http') || trimmed.startsWith('/') || trimmed.startsWith('mailto:')) return false;
  if (trimmed.startsWith('tabler:')) return false;
  if (/^\d+[\d,.+-]*$/.test(trimmed)) return false;
  return true;
}

function gather(node, out, parentKey = '') {
  if (Array.isArray(node)) {
    for (const item of node) {
      if (typeof item === 'string') {
        if (shouldTranslate(parentKey, item)) out.push({ key: parentKey, text: item });
      } else {
        gather(item, out, parentKey);
      }
    }
    return;
  }
  if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node)) {
      if (typeof value === 'string') {
        if (shouldTranslate(key, value)) out.push({ key, text: value });
      } else {
        gather(value, out, key);
      }
    }
  }
}

async function translateBatch(texts, lang) {
  const urls = [];
  const prepared = texts.map((text) =>
    text.replace(/\]\(([^)\s]+)\)/g, (_match, url) => {
      const token = `QURL${urls.length}Q`;
      urls.push(url);
      return `](${token})`;
    })
  );
  const joined = prepared.map((text, index) => `[[[${index}]]]${protect(text)}`).join('\n');
  const endpoints = [
    `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${lang}&dt=t&q=`,
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${lang}&dt=t&q=`,
  ];

  for (let attempt = 0; attempt < 4; attempt++) {
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint + encodeURIComponent(joined), {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          signal: AbortSignal.timeout(25000),
        });
        const raw = await response.text();
        let data;
        try {
          data = JSON.parse(raw);
        } catch {
          continue;
        }

        let output = '';
        if (Array.isArray(data)) {
          if (Array.isArray(data[0]) && Array.isArray(data[0][0])) {
            output = data[0]
              .map((segment) =>
                Array.isArray(segment)
                  ? typeof segment[0] === 'string'
                    ? segment[0]
                    : ''
                  : typeof segment === 'string'
                    ? segment
                    : ''
              )
              .join('');
          } else {
            output = data
              .map((item) => (typeof item === 'string' ? item : Array.isArray(item) ? item.join('') : ''))
              .join('');
          }
        } else if (typeof data === 'string') {
          output = data;
        }

        const parts = {};
        const marker = /\[{2,3}(\d+)\]{2,3}([\s\S]*?)(?=\n?\[{2,3}\d+\]{2,3}|$)/g;
        let match;
        while ((match = marker.exec(output))) {
          parts[Number(match[1])] = restore(match[2].trim()).replace(
            /QURL(\d+)Q/gi,
            (_token, index) => urls[Number(index)] ?? ''
          );
        }

        const valid =
          Object.keys(parts).length === texts.length &&
          texts.every((_, index) => {
            const translated = parts[index] || '';
            return translated && !/,,,|_20\d\d|\.md\b/.test(translated);
          });
        if (valid) return parts;
      } catch {
        // try the next endpoint
      }
    }
    await sleep(600 * (attempt + 1));
  }
  return null;
}

function apply(node, lang, parentKey = '') {
  if (Array.isArray(node)) {
    return node.map((item) => {
      if (typeof item === 'string' && shouldTranslate(parentKey, item)) {
        return cache[lang + '::' + item] || item;
      }
      return apply(item, lang, parentKey);
    });
  }
  if (node && typeof node === 'object') {
    const out = {};
    for (const [key, value] of Object.entries(node)) {
      if (typeof value === 'string' && shouldTranslate(key, value)) {
        out[key] = cache[lang + '::' + value] || value;
      } else if (value && typeof value === 'object') {
        out[key] = apply(value, lang, key);
      } else {
        out[key] = value;
      }
    }
    return out;
  }
  return node;
}

async function main() {
  if (!fs.existsSync(EN_PATH)) throw new Error(`EN source not found: ${EN_PATH}`);
  const enDoc = YAML.parse(fs.readFileSync(EN_PATH, 'utf8'));
  const items = [];
  gather(enDoc, items);
  const unique = [...new Set(items.map((item) => item.text))];
  console.log(`[${PAGE}] unique strings: ${unique.length}`);

  for (const lang of LANGS) {
    const outputPath = path.join(ROOT, 'src/data/pages', lang, `${PAGE}.yaml`);
    if (!FORCE && fs.existsSync(outputPath)) {
      const existing = YAML.parse(fs.readFileSync(outputPath, 'utf8'));
      if (JSON.stringify(existing) === JSON.stringify(apply(enDoc, lang))) {
        console.log(`[${PAGE}] ${lang}: up to date`);
        continue;
      }
    }

    const pending = unique.filter((text) => !cache[lang + '::' + text]);
    const batches = [];
    let current = [];
    let chars = 0;
    for (const text of pending) {
      if (current.length >= BATCH || chars + text.length > MAX_CHARS) {
        batches.push(current);
        current = [];
        chars = 0;
      }
      current.push(text);
      chars += text.length + 12;
    }
    if (current.length) batches.push(current);

    let done = 0;
    for (const batch of batches) {
      const result = await translateBatch(batch, lang);
      if (result) {
        batch.forEach((text, index) => {
          if (result[index]) cache[lang + '::' + text] = result[index];
        });
        done += batch.length;
      }
      fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 0), 'utf8');
      await sleep(120);
    }

    const translated = apply(enDoc, lang);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, YAML.stringify(translated, { lineWidth: 0, singleQuote: true }), 'utf8');
    console.log(`[${PAGE}] ${lang}: batches=${batches.length} newly=${done}`);
  }
  console.log(`[${PAGE}] done`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
