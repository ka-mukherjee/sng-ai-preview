import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { PRODUCTS, SERVICE_PILLARS, INITIAL_CLIENTS } from '../src/data/siteData.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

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

test('vercel.json and GitHub Actions auto-deploy workflow are configured', () => {
  const vercelPath = path.join(ROOT, 'vercel.json');
  assert.ok(existsSync(vercelPath), 'vercel.json must exist');
  const vercelCfg = JSON.parse(readFileSync(vercelPath, 'utf8'));
  assert.equal(vercelCfg.framework, 'vite');
  assert.equal(vercelCfg.outputDirectory, 'dist');
  assert.ok(Array.isArray(vercelCfg.headers) && vercelCfg.headers.length >= 2);
  assert.ok(existsSync(path.join(ROOT, 'deploy', 'ci-deploy.yml')));
});
