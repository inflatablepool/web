import test from 'node:test';
import assert from 'node:assert/strict';
import { pruneDecision, findStaleKeys, assertCompleteListing, PRUNE_CONFIRM_PHRASE } from './lib/r2-prune-policy.mjs';

test('pruning is a dry-run by default', () => {
  assert.equal(pruneDecision({ argv: [], env: {} }).mode, 'dry-run');
});

test('a --prune flag without confirmation stays a dry-run', () => {
  assert.equal(pruneDecision({ argv: ['--prune'], env: {} }).mode, 'dry-run');
  assert.equal(pruneDecision({ argv: ['--prune'], env: { R2_PRUNE_CONFIRM: 'wrong' } }).mode, 'dry-run');
});

test('explicit confirmation enables deletion outside production', () => {
  const decision = pruneDecision({
    argv: ['--prune'],
    env: { R2_PRUNE_CONFIRM: PRUNE_CONFIRM_PHRASE, DEPLOY_ENV: 'staging' },
  });
  assert.equal(decision.mode, 'delete');
});

test('production requires the extra acknowledgement', () => {
  const env = { R2_PRUNE_CONFIRM: PRUNE_CONFIRM_PHRASE, DEPLOY_ENV: 'production' };
  assert.equal(pruneDecision({ argv: ['--prune'], env }).mode, 'dry-run');
  assert.equal(pruneDecision({ argv: ['--prune'], env: { ...env, R2_PRUNE_ALLOW_PRODUCTION: 'true' } }).mode, 'delete');
});

test('stale keys stay inside synced prefixes with local files', () => {
  const stale = findStaleKeys({
    existingKeys: ['images/a.webp', 'images/old.webp', 'files/keep.pdf', 'other/x.txt'],
    localKeys: ['images/a.webp'],
    prefixes: ['images', 'files'],
    prefixHasLocal: new Map([
      ['images', true],
      ['files', false],
    ]),
  });
  assert.deepEqual(stale, ['images/old.webp']);
});

test('a truncated listing without a cursor is rejected', () => {
  assert.throws(() => assertCompleteListing({ is_truncated: true }), /truncated/);
  assert.doesNotThrow(() => assertCompleteListing({ is_truncated: true, cursor: 'next' }));
  assert.doesNotThrow(() => assertCompleteListing({ is_truncated: false }));
});
