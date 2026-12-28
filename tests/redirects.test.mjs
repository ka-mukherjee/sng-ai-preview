import test from 'node:test';
import assert from 'node:assert/strict';
import * as site from '../src/data/siteData.ts';
import {
  EXPECTED_PRODUCTS,
  LEGAL_DOMAIN,
  VALID_URL_CASES,
  INVALID_URL_CASES,
  NON_STRING_INPUTS,
  readProjectFile,
} from './fixtures.mjs';

const { PRODUCTS, isValidProductUrl } = site;

test('siteData exports isValidProductUrl(url, domain)', () => {
  assert.equal(typeof isValidProductUrl, 'function', 'isValidProductUrl must be exported');
});

// ---------------------------------------------------------------- unit: accepted

for (const [url, label] of VALID_URL_CASES) {
  test(`accepts valid destination: ${label}`, () => {
    assert.equal(isValidProductUrl(url, LEGAL_DOMAIN), true, url);
  });
}

// ---------------------------------------------------------------- unit: rejected

for (const [url, label] of INVALID_URL_CASES) {
  test(`rejects invalid destination: ${label}`, () => {
    assert.equal(isValidProductUrl(url, LEGAL_DOMAIN), false, JSON.stringify(url));
  });
}

test('rejects any URL when the expected domain is empty', () => {
  assert.equal(isValidProductUrl('https://legal.sng-ai.com', ''), false);
});

test('never throws on non-string runtime input; returns false', () => {
  for (const bad of NON_STRING_INPUTS) {
    assert.doesNotThrow(() => isValidProductUrl(bad, LEGAL_DOMAIN));
    assert.equal(isValidProductUrl(bad, LEGAL_DOMAIN), false, `url=${JSON.stringify(bad)}`);
    assert.equal(isValidProductUrl('https://legal.sng-ai.com', bad), false, `domain=${JSON.stringify(bad)}`);
  }
});

test('is a pure predicate (same input, same result; returns a boolean)', () => {
  const a = isValidProductUrl('https://legal.sng-ai.com', LEGAL_DOMAIN);
  const b = isValidProductUrl('https://legal.sng-ai.com', LEGAL_DOMAIN);
  assert.equal(typeof a, 'boolean');
  assert.equal(a, b);
});

// ---------------------------------------------------------------- integration with PRODUCTS

test('every product default destination validates against its own domain', () => {
  for (const p of PRODUCTS) {
    assert.equal(isValidProductUrl(p.externalUrl, p.externalDomain), true, `${p.id}: ${p.externalUrl}`);
  }
});

test('product destinations are not interchangeable across products', () => {
  for (const source of PRODUCTS) {
    for (const target of PRODUCTS) {
      if (source.id === target.id) continue;
      assert.equal(
        isValidProductUrl(source.externalUrl, target.externalDomain),
        false,
        `${source.id} URL must not validate for ${target.id}`,
      );
    }
  }
});

test('HTTP downgrade of each product destination is rejected', () => {
  for (const { id, domain } of EXPECTED_PRODUCTS) {
    assert.equal(isValidProductUrl(`http://${domain}`, domain), false, id);
  }
});

test('validation does not mutate product data', () => {
  const snapshot = JSON.stringify(PRODUCTS);
  for (const p of PRODUCTS) isValidProductUrl(`https://evil.example/${p.externalDomain}`, p.externalDomain);
  assert.equal(JSON.stringify(PRODUCTS), snapshot);
});

// ---------------------------------------------------------------- modal wiring (static)

test('ProductRedirectModal gates launch through isValidProductUrl', () => {
  const modal = readProjectFile('src/components/ProductRedirectModal.tsx');
  assert.ok(modal, 'ProductRedirectModal.tsx must exist');
  assert.match(modal, /isValidProductUrl/, 'modal should validate destinations via the shared helper');
});

test('ProductRedirectModal handles clipboard rejection instead of assuming success', () => {
  const modal = readProjectFile('src/components/ProductRedirectModal.tsx');
  assert.ok(modal);
  assert.match(modal, /clipboard/);
  assert.match(modal, /\.catch\(|catch\s*(\(|\{)/, 'clipboard write must handle failure');
});
