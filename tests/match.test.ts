import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findServices } from '../src/lib/match.ts';
import { services } from '../src/lib/services.ts';

const find = (query: string) => findServices(query, services);

test('the examples from the brief', () => {
  assert.deepEqual(find('leaking tap'), ['plumber']);
  assert.deepEqual(find('bijli'), ['electrician']);
  assert.deepEqual(find('sofa'), ['cleaner']);
  assert.deepEqual(find('fan not working'), ['electrician']);
});

test('every keyword finds its own service and no other', () => {
  for (const service of services) {
    const all = [...service.words, ...('wholeWords' in service ? service.wholeWords : [])];
    for (const word of all) assert.deepEqual(find(word), [service.id], word);
  }
});

test('"ac" and "ups" match as whole words only', () => {
  assert.deepEqual(find('AC not working'), ['ac']);
  assert.deepEqual(find('my A/C'), ['ac']);
  assert.deepEqual(find('UPS battery'), ['electrician']);
  assert.deepEqual(find('backyard'), []);
  assert.deepEqual(find('cups'), []);
});

test('several services can match', () => {
  assert.deepEqual(find('AC leaking water'), ['plumber', 'ac']);
  assert.deepEqual(find('clean the water tank'), ['plumber', 'cleaner']);
});

test('Urdu word endings and spellings', () => {
  assert.deepEqual(find('پنکھے کی مرمت'), ['electrician']);
  assert.deepEqual(find('نلکے سے پانی'), ['plumber']);
  assert.deepEqual(find('صوفے کی صفائی'), ['cleaner']);
  assert.deepEqual(find('وائرنگ'), ['electrician']);
  assert.deepEqual(find('اےسی'), ['ac']);
  assert.deepEqual(find('بجلي'), ['electrician']);
});

test('half-typed words, service names, and no match', () => {
  assert.deepEqual(find('bij'), ['electrician']);
  assert.deepEqual(find('plumber'), ['plumber']);
  assert.deepEqual(find('carpenter'), ['carpenter']);
  assert.deepEqual(find('something else'), []);
  assert.deepEqual(find(''), []);
});
