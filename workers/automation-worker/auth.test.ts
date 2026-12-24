import test from 'node:test';
import assert from 'node:assert/strict';
import { isAutomationAuthorized, MIN_TOKEN_LENGTH } from './src/auth';
import worker from './src/index';

const TOKEN = 'a'.repeat(MIN_TOKEN_LENGTH);

function request(headers: Record<string, string> = {}): Request {
  return new Request('https://automation.example.com/api/automation/run', { method: 'POST', headers });
}

test('rejects missing, short and wrong secrets', () => {
  assert.equal(isAutomationAuthorized(request(), undefined), false);
  assert.equal(isAutomationAuthorized(request({ authorization: `Bearer ${TOKEN}` }), 'short'), false);
  assert.equal(isAutomationAuthorized(request({ authorization: `Bearer ${'b'.repeat(MIN_TOKEN_LENGTH)}` }), TOKEN), false);
});

test('accepts bearer and x-automation-token headers', () => {
  assert.equal(isAutomationAuthorized(request({ authorization: `Bearer ${TOKEN}` }), TOKEN), true);
  assert.equal(isAutomationAuthorized(request({ 'x-automation-token': TOKEN }), TOKEN), true);
});

test('worker fails closed when the secret is not configured', async () => {
  const env = {} as never;
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 503);
});

test('worker rejects unauthenticated HTTP requests', async () => {
  const env = { AUTOMATION_TOKEN: TOKEN } as never;
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: 'Unauthorized' });
});
