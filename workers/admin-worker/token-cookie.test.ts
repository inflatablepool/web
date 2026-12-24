import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTokenCookie, clearTokenCookie, TOKEN_COOKIE } from './token-cookie';

test('token cookie is HttpOnly, Secure and SameSite=Lax', () => {
  const cookie = buildTokenCookie('ghp_example_token');
  assert.match(cookie, new RegExp(`^${TOKEN_COOKIE}=`));
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /Secure/);
  assert.match(cookie, /SameSite=Lax/);
  assert.match(cookie, /Max-Age=2592000/);
});

test('token value is URL-encoded', () => {
  assert.match(buildTokenCookie('a/b'), /ks-gh-token=a%2Fb/);
});

test('clear cookie expires immediately and keeps HttpOnly', () => {
  const cookie = clearTokenCookie();
  assert.match(cookie, /Max-Age=0/);
  assert.match(cookie, /HttpOnly/);
});
