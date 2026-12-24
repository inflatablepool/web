/**
 * Automation worker authorization (issue #13).
 *
 * Every public HTTP route requires a shared secret supplied as
 * `Authorization: Bearer <token>` or `x-automation-token: <token>`.
 * Scheduled (cron) execution does not pass through this check.
 *
 * Fails closed: if the secret is not configured, all HTTP requests are
 * rejected instead of being treated as authorized.
 */

export const MIN_TOKEN_LENGTH = 32;

function constantTimeEqual(a: string, b: string): boolean {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i += 1) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function extractToken(request: Request): string | null {
  const header = request.headers.get('authorization') ?? '';
  if (header.toLowerCase().startsWith('bearer ')) {
    const value = header.slice(7).trim();
    if (value) return value;
  }
  const direct = request.headers.get('x-automation-token')?.trim();
  return direct || null;
}

export function isAutomationAuthorized(request: Request, expected: string | undefined): boolean {
  if (!expected || expected.length < MIN_TOKEN_LENGTH) return false;
  const provided = extractToken(request);
  if (!provided) return false;
  return constantTimeEqual(provided, expected);
}
