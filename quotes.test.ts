import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { once } from 'node:events';
import { quoteMail, quoteRoute } from './quotes.ts';

for (const category of ['Web apps & software', 'Mobile apps']) {
  test(category + ' quotes only reach the studio after validation', async (t) => {
    const app = express();
    const sent: ReturnType<typeof quoteMail>[] = [];
    app.use(
      '/api/quote',
      quoteRoute(async (data) => {
        sent.push(quoteMail(data));
      }),
    );
    const server = app.listen(0, '127.0.0.1');
    t.after(() => {
      server.close();
    });
    await once(server, 'listening');
    const address = server.address();
    assert(address && typeof address === 'object');
    const origin = 'http://127.0.0.1:' + address.port;
    const quote = {
      name: 'Test User',
      email: 'test@example.com',
      category,
      website: '',
      message: 'An app for a small business <test>',
    };
    async function submit(properties = {}, source = origin) {
      const response = await fetch(origin + '/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: source },
        body: JSON.stringify({ ...quote, ...properties }),
      });
      return response.status;
    }
    assert.equal(await submit({}, 'https://example.org'), 403);
    assert.equal(await submit({ website: 'filled' }), 400);
    assert.equal(await submit({ email: 'invalid' }), 400);
    assert.equal(await submit({ message: ' ' }), 400);
    assert.equal(await submit(), 200);
    assert.equal(await submit(), 429);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].to, 'info@noxstdio.com');
    assert(!('html' in sent[0]));
    assert(sent[0].text.includes('Project: ' + quote.category));
    assert(sent[0].text.endsWith(quote.message));
  });
}
test('rejects uploads, invalid categories, oversized input and delivery failures', async (t) => {
  const app = express();
  app.use(
    quoteRoute(async () => {
      throw Error('mail unavailable');
    }),
  );
  const server = app.listen(0, '127.0.0.1');
  t.after(() => {
    server.close();
  });
  await once(server, 'listening');
  const address = server.address();
  assert(address && typeof address === 'object');
  const origin = 'http://127.0.0.1:' + address.port;
  const data = {
    name: 'Test User',
    email: 'test@example.com',
    category: 'Websites',
    website: '',
    message: 'Website redesign',
  };
  const post = async (value: object) =>
    (
      await fetch(origin, {
        method: 'POST',
        headers: { Origin: origin, 'Content-Type': 'application/json' },
        body: JSON.stringify(value),
      })
    ).status;
  assert.equal((await fetch(origin, { method: 'POST', body: new FormData() })).status, 415);
  assert.equal(await post({ ...data, category: 'Unknown' }), 400);
  assert.equal(await post({ ...data, message: 'x'.repeat(17000) }), 413);
  assert.equal(await post(data), 503);
});
