import assert from 'node:assert/strict';
import { test } from 'node:test';
import { URL } from 'node:url';
import { mirrorRedirects, mirrorHeaders, mirrorHost } from '../legacy-mirror.mjs';

test('mirror redirects only the retired host and verified document routes', () => {
  const rules = mirrorRedirects();
  assert.equal(rules.length, 30);
  assert.ok(rules.every(rule => rule.permanent && rule.has[0].value === mirrorHost));
  assert.ok(rules.every(rule => !rule.source.includes(':')));
  assert.equal(rules.find(rule => rule.source === '/').destination, 'https://handbook.raidguild.org/');
  assert.equal(rules.find(rule => rule.source === '/resources/glossary').destination,
    'https://handbook.raidguild.org/docs/resources/glossary');
});

test('no route consumes or overwrites query parameters', () => {
  for (const rule of mirrorRedirects()) {
    assert.equal(rule.has.length, 1);
    assert.equal(rule.has[0].type, 'host');
    assert.equal(new URL(rule.destination).search, '');
  }
  // Next.js forwards unmatched incoming query parameters by default.
});

test('unknown mirror pages are noindex without blocking crawling or redirecting assets', () => {
  const [rule] = mirrorHeaders();
  assert.deepEqual(rule.has, [{ type: 'host', value: mirrorHost }]);
  assert.deepEqual(rule.headers, [{ key: 'X-Robots-Tag', value: 'noindex' }]);
  assert.ok(!mirrorRedirects().some(rule => rule.source.startsWith('/img')));
});
