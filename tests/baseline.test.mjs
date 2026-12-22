import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, SERVICE_PILLARS, INITIAL_CLIENTS } from '../src/data/siteData.ts';

test('flagship products define standalone redirect domains and capabilities', () => {
  assert.ok(PRODUCTS.length >= 4);
  for (const product of PRODUCTS) {
    assert.ok(product.id.length > 0);
    assert.ok(product.externalUrl.startsWith('https://'));
    assert.ok(product.capabilities.length >= 3);
  }
});

test('transformation pillar and client roster include two new client slots', () => {
  assert.ok(SERVICE_PILLARS.length >= 4);
  const newClients = INITIAL_CLIENTS.filter((c) => c.isNew);
  assert.equal(newClients.length, 2);
});
