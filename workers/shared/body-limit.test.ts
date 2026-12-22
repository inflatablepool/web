import test from 'node:test';
import assert from 'node:assert/strict';
import { contentLengthOf, exceedsContentLength, readJsonLimited } from './body-limit';

function jsonRequest(body: string, headers: Record<string, string> = {}): Request {
  return new Request('https://example.com/api', { method: 'POST', headers, body });
}

test('reads and parses small JSON bodies', async () => {
  const result = await readJsonLimited(jsonRequest('{"question":"hello"}'), 1024);
  assert.equal(result.tooLarge, false);
  assert.deepEqual(result.data, { question: 'hello' });
});

test('rejects oversized bodies from Content-Length before parsing', async () => {
  const request = jsonRequest('{}', { 'content-length': '2048' });
  assert.equal(contentLengthOf(request), 2048);
  assert.equal(exceedsContentLength(request, 1024), true);
  const result = await readJsonLimited(request, 1024);
  assert.equal(result.tooLarge, true);
  assert.equal(result.data, null);
});

test('rejects streamed bodies that exceed the cap', async () => {
  const big = 'x'.repeat(4096);
  const result = await readJsonLimited(jsonRequest(`{"text":"${big}"}`), 1024);
  assert.equal(result.tooLarge, true);
});

test('empty body is treated as an empty object', async () => {
  const result = await readJsonLimited(new Request('https://example.com/api', { method: 'POST' }), 1024);
  assert.equal(result.tooLarge, false);
  assert.deepEqual(result.data, {});
});
