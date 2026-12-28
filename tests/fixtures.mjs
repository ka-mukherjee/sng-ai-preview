// Shared fixtures for the Shaw & Goswami AI test suite.
// Not a test file: the name does not match node --test discovery patterns.

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Read a project file relative to the repo root; returns null when absent. */
export function readProjectFile(relPath) {
  const full = path.join(ROOT, relPath);
  return existsSync(full) ? readFileSync(full, 'utf8') : null;
}

// ---- Frozen identity data (contract §3: preserve IDs, domains, statuses, client IDs)

export const EXPECTED_PRODUCTS = Object.freeze([
  { id: 'cyber', domain: 'cyber.sng-ai.com' },
  { id: 'legal', domain: 'legal.sng-ai.com' },
  { id: 'infra', domain: 'infra.sng-ai.com' },
  { id: 'nexus', domain: 'nexus.sng-ai.com' },
]);

export const ALLOWED_STATUSES = Object.freeze(['Live Platform', 'Enterprise Beta', 'Active Deployment']);

export const EXPECTED_CLIENT_IDS = Object.freeze([
  'c-new-1',
  'c-new-2',
  'nano-international',
  'petronet-mhb',
  'ezintsha-research',
  'moriton-equine',
  'zebra-international',
]);
export const EDITABLE_CLIENT_IDS = Object.freeze(['c-new-1', 'c-new-2']);

export const EXPECTED_STAGES = Object.freeze(['Discover', 'Prepare', 'Build', 'Embed', 'Scale']);

export const SECTION_ANCHORS = Object.freeze(['products', 'transformation', 'deployments', 'briefing']);

// ---- Content integrity (contract §4: no unsupported absolute guarantees)

export const BANNED_PHRASES = Object.freeze([
  /zero[-\s]?latency/i,
  /without (any )?hallucination/i,
  /hallucination[-\s]?free/i,
  /\bguarantee[sd]?\b/i,
  // Qualified so CSS values like `w-[100%]` in source files don't false-positive.
  /\b100\s?%\s+(accura\w*|secur\w*|uptime|reliab\w*|safe\w*|complian\w*|detection)/i,
  /\bnever (fails?|misses|breaks)\b/i,
  /\bunbreakable\b/i,
  /\bunhackable\b/i,
  /\bzero[-\s]risk\b/i,
  /\bfully autonomous\b/i,
  /\berror[-\s]free\b/i,
  /\bbulletproof\b/i,
]);

/** Recursively collect every string value from nested data. */
export function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

// ---- Redirect validation cases (contract §5)

export const LEGAL_DOMAIN = 'legal.sng-ai.com';

export const VALID_URL_CASES = Object.freeze([
  ['https://legal.sng-ai.com', 'canonical origin'],
  ['https://legal.sng-ai.com/', 'trailing slash'],
  ['https://legal.sng-ai.com/workspace', 'path on correct host'],
  ['https://legal.sng-ai.com/review?matter=42#clauses', 'query and fragment'],
]);

export const INVALID_URL_CASES = Object.freeze([
  ['', 'empty string'],
  ['   ', 'whitespace only'],
  ['not a url', 'malformed text'],
  ['legal.sng-ai.com', 'missing scheme'],
  ['//legal.sng-ai.com', 'protocol-relative'],
  ['https://', 'scheme without host'],
  ['http://legal.sng-ai.com', 'plain HTTP'],
  ['ftp://legal.sng-ai.com', 'FTP protocol'],
  ['javascript:alert(1)', 'javascript: protocol'],
  ['data:text/html,<script>alert(1)</script>', 'data: protocol'],
  ['file:///C:/Windows/system32', 'file: protocol'],
  ['https://legal.sng-ai.com.evil.example', 'domain used as prefix of attacker host'],
  ['https://evil.example/legal.sng-ai.com', 'domain hidden in path'],
  ['https://evil.example/?next=https://legal.sng-ai.com', 'domain hidden in query'],
  ['https://legal.sng-ai.com@evil.example', 'domain hidden in userinfo'],
  ['https://evillegal.sng-ai.com', 'lookalike prefix'],
  ['https://legal-sng-ai.com', 'hyphen lookalike'],
  ['https://a.legal.sng-ai.com', 'unexpected subdomain'],
  ['https://cyber.sng-ai.com', 'another product domain'],
]);

export const NON_STRING_INPUTS = Object.freeze([undefined, null, 42, {}, []]);
