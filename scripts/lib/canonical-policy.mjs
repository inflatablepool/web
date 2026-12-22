/**
 * Canonical metadata policy for the AI corpus (issue #22).
 *
 * Pages are only indexed when their canonical metadata is present, absolute,
 * same-origin and self-referential. Missing, malformed, foreign-origin or
 * cross-page canonicals are rejected instead of silently accepted.
 */

export const ALLOWED_CANONICAL_HOSTS = ['inflatablepoolfactory.com', 'www.inflatablepoolfactory.com'];

const normalize = (value) => value.replace(/\/+$/, '').replace(/^\//, '');

export function canonicalStatus(html, urlPath) {
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1] || '';
  if (!canonical.trim()) return 'missing';

  let parsed;
  try {
    parsed = new URL(canonical);
  } catch {
    return 'invalid';
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return 'invalid';
  if (!ALLOWED_CANONICAL_HOSTS.includes(parsed.hostname.toLowerCase())) return 'foreign';
  if (!parsed.pathname) return 'invalid';

  return normalize(parsed.pathname) === normalize(urlPath) ? 'self' : 'folded';
}
