#!/usr/bin/env node
/**
 * Entity consistency gate (GEO V3, P0).
 *
 * `src/config/facts.json` is the single source of truth for the brand and
 * legal identity. `src/data/geo/entity.json` must not drift from it, and no
 * source file may invent a registration name or address.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const facts = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'config', 'facts.json'), 'utf8'));
const entity = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'geo', 'entity.json'), 'utf8'));

const errors = [];

if (entity.name !== facts.brand.name) {
  errors.push(`entity.json name "${entity.name}" != facts.json brand.name "${facts.brand.name}"`);
}
if (facts.brand.legalEntityStatus === 'verified') {
  if (!facts.brand.legalName) errors.push('facts.json: verified legal entity has no legalName');
  if (entity.legalName !== facts.brand.legalName) {
    errors.push(`entity.json legalName "${entity.legalName}" != facts.json brand.legalName "${facts.brand.legalName}"`);
  }
} else {
  if (facts.brand.legalName) errors.push('facts.json: unverified legal entity should not publish legalName');
  if (entity.legalName) errors.push('entity.json publishes a legalName while the legal entity is unverified');
}
if (
  entity.url &&
  facts.brand.url &&
  String(entity.url).replace(/\/+$/, '') !== String(facts.brand.url).replace(/\/+$/, '')
) {
  errors.push(`entity.json url "${entity.url}" != facts.json brand.url "${facts.brand.url}"`);
}

const FORBIDDEN_IDENTITY = [
  /Qingdao Vatrad/i,
  /registered (?:company|entity) name[^\n]{0,40}?:/i,
  /company registration number[^\n]{0,20}?\b\d{6,}/i,
];

const SCAN_DIRS = [path.join(ROOT, 'src')];
const SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', 'generated']);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full);
      continue;
    }
    if (!/\.(ts|astro|yaml|yml|json|mdx|md)$/i.test(entry.name)) continue;
    const text = fs.readFileSync(full, 'utf8');
    for (const pattern of FORBIDDEN_IDENTITY) {
      if (pattern.test(text)) {
        errors.push(`${path.relative(ROOT, full)}: unverified legal-entity detail (${pattern})`);
      }
    }
  }
}
SCAN_DIRS.forEach(walk);

if (errors.length > 0) {
  console.error(`[entity-consistency] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(
  `[entity-consistency] PASS (brand="${facts.brand.name}", legal entity=${facts.brand.legalName ?? 'pending verification'}, entity.json in sync)`
);
