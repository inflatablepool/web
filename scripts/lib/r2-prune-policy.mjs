/**
 * R2 prune safety policy (issue #9).
 *
 * Pruning is a destructive operation. The default is a dry-run: stale keys are
 * listed but never deleted. Deletion requires the explicit `--prune` flag, the
 * confirmation phrase in R2_PRUNE_CONFIRM, and (for production deployments) the
 * R2_PRUNE_ALLOW_PRODUCTION=true acknowledgement.
 */

export const PRUNE_CONFIRM_PHRASE = 'delete-stale-r2-assets';

/**
 * @returns {{ mode: 'dry-run' | 'delete', reason: string }}
 */
export function pruneDecision({ argv = [], env = {} } = {}) {
  if (!argv.includes('--prune')) {
    return { mode: 'dry-run', reason: 'no --prune flag' };
  }
  if (env.R2_PRUNE_CONFIRM !== PRUNE_CONFIRM_PHRASE) {
    return { mode: 'dry-run', reason: 'missing/incorrect R2_PRUNE_CONFIRM' };
  }
  const isProduction = env.DEPLOY_ENV === 'production' || env.CF_PAGES_BRANCH === 'main';
  if (isProduction && env.R2_PRUNE_ALLOW_PRODUCTION !== 'true') {
    return { mode: 'dry-run', reason: 'production requires R2_PRUNE_ALLOW_PRODUCTION=true' };
  }
  return { mode: 'delete', reason: 'explicitly confirmed' };
}

/**
 * Stale keys are only considered inside synced prefixes that still have local
 * files. An empty local prefix is always skipped so a broken checkout cannot
 * wipe a prefix.
 */
export function findStaleKeys({ existingKeys, localKeys, prefixes, prefixHasLocal }) {
  const local = new Set(localKeys);
  const stale = [];
  for (const key of existingKeys) {
    const dir = prefixes.find((prefix) => key.startsWith(prefix + '/'));
    if (!dir) continue;
    if (prefixHasLocal.get(dir) === false) continue;
    if (!local.has(key)) stale.push(key);
  }
  return stale;
}

export function assertCompleteListing(resultInfo) {
  if (resultInfo && resultInfo.is_truncated && !resultInfo.cursor) {
    throw new Error('R2 listing is truncated without a cursor; refusing to prune on a partial listing');
  }
}
