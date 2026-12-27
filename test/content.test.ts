import { test } from 'node:test';
import assert from 'node:assert/strict';
import { featured, more } from '../src/data/content.ts';

const PUBLIC = [
  'llm-roofline-benchmark', 'constrained-llm-extraction', 'eeg-detection', 'network-intrusion-detector',
  'concord', 'sentinel-ai', 'mini-search-engine', 'llm-fundamentals', 'atomity-multicloud',
];

test('five featured projects, each with a result and a status', () => {
  assert.equal(featured.length, 5);
  for (const p of featured) assert.ok(p.problem && p.built && p.result && p.status && (!p.figure || p.figure.rows.length >= 2), p.repo);
});

test('every project links to a known public repository', () => {
  for (const p of [...featured, ...more]) assert.ok(PUBLIC.includes(p.repo), p.repo);
});
