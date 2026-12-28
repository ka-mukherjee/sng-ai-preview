import test from 'node:test';
import assert from 'node:assert/strict';
import * as site from '../src/data/siteData.ts';
import {
  EXPECTED_PRODUCTS,
  ALLOWED_STATUSES,
  EXPECTED_CLIENT_IDS,
  EDITABLE_CLIENT_IDS,
  EXPECTED_STAGES,
  SECTION_ANCHORS,
  BANNED_PHRASES,
  collectStrings,
  readProjectFile,
} from './fixtures.mjs';

const { PRODUCTS, SERVICE_PILLARS, INITIAL_CLIENTS, TRANSFORMATION_STAGES } = site;
const isNonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;

// ---------------------------------------------------------------- products

test('exactly four flagship products with unique, preserved IDs', () => {
  assert.ok(Array.isArray(PRODUCTS), 'PRODUCTS must be an array');
  assert.equal(PRODUCTS.length, 4);
  const ids = PRODUCTS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, 'product IDs must be unique');
  assert.deepEqual([...ids].sort(), EXPECTED_PRODUCTS.map((p) => p.id).sort());
});

test('each product keeps its HTTPS destination on the expected domain', () => {
  for (const { id, domain } of EXPECTED_PRODUCTS) {
    const product = PRODUCTS.find((p) => p.id === id);
    assert.ok(product, `missing product ${id}`);
    assert.equal(product.externalDomain, domain, `${id} domain`);
    const url = new URL(product.externalUrl);
    assert.equal(url.protocol, 'https:', `${id} must use HTTPS`);
    assert.equal(url.hostname, domain, `${id} externalUrl host must equal externalDomain`);
  }
});

test('each product has populated presentation fields and a valid status', () => {
  for (const p of PRODUCTS) {
    for (const field of ['index', 'codename', 'category', 'tagline', 'description']) {
      assert.ok(isNonEmpty(p[field]), `${p.id}.${field} must be non-empty`);
    }
    assert.ok(ALLOWED_STATUSES.includes(p.status), `${p.id} has unknown status "${p.status}"`);
  }
});

test('each product lists at least three non-empty, distinct capabilities', () => {
  for (const p of PRODUCTS) {
    assert.ok(Array.isArray(p.capabilities), `${p.id}.capabilities must be an array`);
    assert.ok(p.capabilities.length >= 3, `${p.id} needs >= 3 capabilities`);
    assert.ok(p.capabilities.every(isNonEmpty), `${p.id} has an empty capability`);
    assert.equal(new Set(p.capabilities).size, p.capabilities.length, `${p.id} has duplicate capabilities`);
  }
});

test('legal intelligence description covers clause risk and citation verification', () => {
  const legal = PRODUCTS.find((p) => p.id === 'legal');
  const text = `${legal.tagline} ${legal.description} ${legal.capabilities.join(' ')}`.toLowerCase();
  assert.match(text, /clause/);
  assert.match(text, /citation/);
  assert.match(text, /jurisdiction/);
});

// ---------------------------------------------------------------- services & lifecycle

test('four service pillars with summaries and deliverables', () => {
  assert.ok(Array.isArray(SERVICE_PILLARS));
  assert.equal(SERVICE_PILLARS.length, 4);
  const titles = SERVICE_PILLARS.map((s) => s.title);
  assert.equal(new Set(titles).size, 4, 'pillar titles must be unique');
  for (const s of SERVICE_PILLARS) {
    assert.ok(isNonEmpty(s.index) && isNonEmpty(s.title) && isNonEmpty(s.summary), `pillar ${s.title} incomplete`);
    assert.ok(Array.isArray(s.deliverables) && s.deliverables.length > 0, `${s.title} needs deliverables`);
    assert.ok(s.deliverables.every(isNonEmpty), `${s.title} has an empty deliverable`);
  }
});

test('TRANSFORMATION_STAGES is exported with five stages in lifecycle order', () => {
  assert.ok('TRANSFORMATION_STAGES' in site, 'siteData must export TRANSFORMATION_STAGES');
  assert.ok(Array.isArray(TRANSFORMATION_STAGES));
  assert.deepEqual([...TRANSFORMATION_STAGES], [...EXPECTED_STAGES]);
});

// ---------------------------------------------------------------- clients

test('client roster preserves all client IDs without duplicates', () => {
  const ids = INITIAL_CLIENTS.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'client IDs must be unique');
  for (const id of EXPECTED_CLIENT_IDS) assert.ok(ids.includes(id), `missing client ${id}`);
});

test('exactly two editable client slots, with non-empty default names', () => {
  const editable = INITIAL_CLIENTS.filter((c) => c.isNew);
  assert.equal(editable.length, 2);
  assert.deepEqual(editable.map((c) => c.id).sort(), [...EDITABLE_CLIENT_IDS].sort());
  for (const c of editable) {
    assert.ok(isNonEmpty(c.name), `${c.id} needs a default name to fall back to`);
    assert.ok(isNonEmpty(c.sector) && isNonEmpty(c.region), `${c.id} sector/region required`);
  }
});

// ---------------------------------------------------------------- claims hygiene

test('site data contains no unsupported absolute guarantees', () => {
  const strings = collectStrings({ PRODUCTS, SERVICE_PILLARS, INITIAL_CLIENTS, TRANSFORMATION_STAGES });
  const hits = [];
  for (const s of strings) for (const re of BANNED_PHRASES) if (re.test(s)) hits.push(`${re} -> "${s}"`);
  assert.deepEqual(hits, [], `unsupported claims found:\n${hits.join('\n')}`);
});

test('presentation sources contain no unsupported absolute guarantees', () => {
  const files = ['src/App.tsx', 'src/components/SciFiIntro.tsx', 'src/components/ProductRedirectModal.tsx', 'index.html'];
  const hits = [];
  for (const f of files) {
    const src = readProjectFile(f);
    if (src === null) continue;
    for (const re of BANNED_PHRASES) {
      const m = src.match(re);
      if (m) hits.push(`${f}: "${m[0]}"`);
    }
  }
  assert.deepEqual(hits, [], `unsupported claims found:\n${hits.join('\n')}`);
});

// ---------------------------------------------------------------- UI integration (static)

test('App preserves the existing section anchors', () => {
  const app = readProjectFile('src/App.tsx');
  assert.ok(app, 'src/App.tsx must exist');
  for (const anchor of SECTION_ANCHORS) {
    assert.match(app, new RegExp(`id=\\{?["'\`]${anchor}["'\`]`), `missing section id "${anchor}"`);
  }
});

test('intro component honours reduced-motion preferences', () => {
  const intro = readProjectFile('src/components/SciFiIntro.tsx');
  assert.ok(intro, 'SciFiIntro.tsx must exist');
  assert.match(intro, /prefers-reduced-motion/, 'SciFiIntro should check prefers-reduced-motion');
  assert.match(intro, /onComplete/, 'SciFiIntro must keep the onComplete contract');
});
