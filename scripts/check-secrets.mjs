#!/usr/bin/env node
/**
 * Credential-in-content gate (issue #2).
 *
 * CMS content is Git-backed. Live API keys and PAT fields must never be added
 * back to the settings YAML or exposed in the admin form.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

const CREDENTIAL_PATTERNS = [
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /re_[A-Za-z0-9]{16,}/,
  /sk_(live|test)_[A-Za-z0-9]{10,}/,
  /AIza[0-9A-Za-z_-]{20,}/,
];

const SCAN_FILES = [
  'src/data/site/secrets.yaml',
  'src/pages/keystatic/branding.astro',
  'src/pages/keystatic/github-token.astro',
];

for (const rel of SCAN_FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const pattern of CREDENTIAL_PATTERNS) {
    if (pattern.test(text)) errors.push(`${rel}: looks like a live credential (${pattern})`);
  }
}

const secretsPath = path.join(ROOT, 'src/data/site/secrets.yaml');
if (fs.existsSync(secretsPath)) {
  const text = fs.readFileSync(secretsPath, 'utf8');
  for (const key of ['contact_resend_api_key', 'contact_submissions_pat', 'gmap_api_key']) {
    if (new RegExp(`^\\s*${key}:`, 'm').test(text)) {
      errors.push(`secrets.yaml: credential field "${key}" must live in Worker secrets, not Git content`);
    }
  }
}

const brandingPath = path.join(ROOT, 'src/pages/keystatic/branding.astro');
if (fs.existsSync(brandingPath)) {
  const text = fs.readFileSync(brandingPath, 'utf8');
  for (const name of ['contact_resend_api_key', 'contact_submissions_pat', 'gmap_api_key']) {
    if (text.includes(`name="${name}"`)) {
      errors.push(`branding.astro: admin form must not expose "${name}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[secrets] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log('[secrets] PASS (no credentials in CMS content; secret fields use Worker secrets)');
