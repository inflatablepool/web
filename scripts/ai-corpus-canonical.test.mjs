import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalStatus, ALLOWED_CANONICAL_HOSTS } from './lib/canonical-policy.mjs';

const page = (href) => `<head><link rel="canonical" href="${href}"></head>`;

test('accepts the same-origin self canonical', () => {
  assert.equal(canonicalStatus(page('https://inflatablepoolfactory.com/products/specs/'), '/products/specs/'), 'self');
  assert.equal(canonicalStatus(page('https://www.inflatablepoolfactory.com/'), '/'), 'self');
});

test('rejects missing and empty canonical', () => {
  assert.equal(canonicalStatus('<head></head>', '/products/'), 'missing');
  assert.equal(canonicalStatus(page(''), '/products/'), 'missing');
});

test('rejects malformed canonical', () => {
  assert.equal(canonicalStatus(page('products/specs/'), '/products/specs/'), 'invalid');
  assert.equal(canonicalStatus(page('javascript:alert(1)'), '/products/'), 'invalid');
});

test('rejects foreign-origin canonical', () => {
  assert.equal(canonicalStatus(page('https://evil.example.com/products/'), '/products/'), 'foreign');
  assert.ok(!ALLOWED_CANONICAL_HOSTS.includes('evil.example.com'));
});

test('treats cross-page canonical as folded', () => {
  assert.equal(canonicalStatus(page('https://inflatablepoolfactory.com/products/'), '/de/products/'), 'folded');
});
