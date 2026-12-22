import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.ts';

const EMBED_MODEL = '@cf/baai/bge-m3';
const LLM_MODEL = '@cf/meta/llama-3.2-3b-instruct';
const QUOTA_ERROR = new Error(
  '4006: you have used up your daily free allocation of 10,000 neurons, please upgrade to the Workers Paid plan.'
);
const ZERO_VECTOR = new Array(1024).fill(0.1);

const MANIFEST = {
  version: 1,
  generatedAt: '2026-12-10T00:00:00.000Z',
  model: EMBED_MODEL,
  dimensions: 1024,
  locales: [{ locale: 'en', file: '/ai-corpus/en.json', hash: 'test-hash', chunks: 2, bytes: 800 }],
};

const CORPUS = {
  locale: 'en',
  model: EMBED_MODEL,
  dimensions: 1024,
  chunks: [
    {
      id: 'en-products-0',
      locale: 'en',
      url: 'https://test.example/products/',
      title: 'Rectangular Pools',
      text: 'Our rectangular drop stitch pools ship in several sizes with reinforced seams and a 3-year warranty.',
      type: 'page',
    },
    {
      id: 'en-contact-0',
      locale: 'en',
      url: 'https://test.example/contact/',
      title: 'Contact',
      text: 'Email the team for a tailored quote on any pool model.',
      type: 'page',
    },
  ],
};

function makeEnv({ aiRun, vectorQuery } = {}) {
  const store = new Map();
  return {
    SITE_ORIGIN: 'https://test.example',
    DATA_BUCKET: {
      async get(key) {
        if (!store.has(key)) return null;
        const value = store.get(key);
        return { text: async () => value };
      },
      async put(key, value) {
        store.set(key, value);
      },
      async delete(key) {
        store.delete(key);
      },
      async list() {
        return { objects: [] };
      },
    },
    AI: { run: aiRun || (async () => { throw QUOTA_ERROR; }) },
    VECTORIZE: {
      query: vectorQuery || (async () => { throw new Error('vectorize must not be reached'); }),
      async upsert() {
        return null;
      },
      async deleteByIds() {
        return null;
      },
    },
  };
}

function makeCtx() {
  const tasks = [];
  return {
    waitUntil(p) {
      tasks.push(p);
    },
    async settle() {
      await Promise.allSettled(tasks);
    },
  };
}

function stubCorpusFetch() {
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).endsWith('/ai-corpus.json')) {
      return new Response(JSON.stringify(MANIFEST), { status: 200 });
    }
    if (String(url).endsWith('/ai-corpus/en.json')) {
      return new Response(JSON.stringify(CORPUS), { status: 200 });
    }
    return new Response('not found', { status: 404 });
  };
  return () => {
    globalThis.fetch = original;
  };
}

async function post(path, body, env) {
  const restore = stubCorpusFetch();
  const ctx = makeCtx();
  try {
    const request = new Request('https://test.example' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const response = await worker.fetch(request, env || makeEnv(), ctx);
    const parsed = await response.json();
    await ctx.settle();
    return { status: response.status, body: parsed };
  } finally {
    restore();
  }
}

test('search degrades to keyword mode when the Workers AI quota is exhausted', async () => {
  const { status, body } = await post('/api/search', { query: 'rectangular drop stitch pools sizes' });
  assert.equal(status, 200);
  assert.equal(body.mode, 'keyword');
  assert.ok(body.results.length > 0);
  assert.equal(body.results[0].url, 'https://test.example/products/');
});

test('search keeps vector mode when AI and Vectorize are available', async () => {
  const env = makeEnv({
    aiRun: async (model) => {
      assert.equal(model, EMBED_MODEL);
      return { data: [ZERO_VECTOR] };
    },
    vectorQuery: async () => ({
      matches: [
        {
          id: 'en-products-0',
          score: 0.92,
          metadata: {
            title: 'Rectangular Pools',
            url: 'https://test.example/products/',
            text: 'x'.repeat(400),
            locale: 'en',
            type: 'page',
          },
        },
      ],
    }),
  });
  const { status, body } = await post('/api/search', { query: 'pools' }, env);
  assert.equal(status, 200);
  assert.equal(body.mode, 'vector');
  assert.equal(body.results.length, 1);
  assert.equal(body.results[0].title, 'Rectangular Pools');
  assert.equal(body.results[0].snippet.length, 300);
});

test('ask falls back to the keyword answer when the Workers AI quota is exhausted', async () => {
  const { status, body } = await post('/api/ask', { question: 'What sizes do rectangular pools have?' });
  assert.equal(status, 200);
  assert.equal(body.mode, 'keyword');
  assert.ok(body.answer.includes('Rectangular Pools'));
  assert.deepEqual(body.sources, [{ title: 'Rectangular Pools', url: 'https://test.example/products/' }]);
});

test('ask rejects an over-long question instead of truncating it', async () => {
  const { status, body } = await post('/api/ask', { question: 'x'.repeat(501) });
  assert.equal(status, 400);
  assert.match(body.error, /500 characters/);
});

test('ask answers from retrieved sources when the LLM fails after embedding succeeded', async () => {
  const env = makeEnv({
    aiRun: async (model) => {
      if (model === EMBED_MODEL) return { data: [ZERO_VECTOR] };
      assert.equal(model, LLM_MODEL);
      throw new Error('model unavailable');
    },
    vectorQuery: async () => ({
      matches: [
        {
          id: 'en-products-0',
          score: 0.9,
          metadata: {
            title: 'Rectangular Pools',
            url: 'https://test.example/products/',
            text: 'Rectangular pool specs live here.',
            locale: 'en',
            type: 'page',
          },
        },
      ],
    }),
  });
  const { status, body } = await post('/api/ask', { question: 'Tell me about rectangular pools' }, env);
  assert.equal(status, 200);
  assert.equal(body.mode, 'sources');
  assert.ok(body.answer.includes('Rectangular Pools'));
  assert.ok(body.answer.includes('Read more'));
  assert.deepEqual(body.sources, [{ title: 'Rectangular Pools', url: 'https://test.example/products/' }]);
});

test('chat falls back to the keyword answer when the Workers AI quota is exhausted', async () => {
  const { status, body } = await post('/api/chat', { question: 'How do I contact the team?' });
  assert.equal(status, 200);
  assert.equal(body.mode, 'keyword');
  assert.ok(String(body.context).includes('Contact'));
  assert.ok(body.answer.includes('Contact'));
});
