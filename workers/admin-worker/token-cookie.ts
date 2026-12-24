/**
 * GitHub CMS token cookie (issue #1).
 *
 * The PAT is stored server-side only: HttpOnly keeps it out of browser
 * JavaScript, Secure forces TLS and SameSite=Lax limits cross-site sends.
 */

export const TOKEN_COOKIE = 'ks-gh-token';
export const TOKEN_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

export function buildTokenCookie(token: string): string {
  return `${TOKEN_COOKIE}=${encodeURIComponent(token)}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${TOKEN_MAX_AGE_SECONDS}`;
}

export function clearTokenCookie(): string {
  return `${TOKEN_COOKIE}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0`;
}
