// Guides and mocks match the sheet's coach name regardless of case ("DIngDIng" on the sheet, "DingDing" in the guide).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guideFor, GUIDES } from '../lib/guides/index.mjs';
import { mockFor } from '../lib/mocks/index.mjs';

test('the DingDing guide is found under the sheet spelling "DIngDIng"', () => {
  assert.ok(GUIDES.some((g) => g.coach === 'DingDing'));
  const exact = guideFor(5, 9, 'DingDing');
  const sheet = guideFor(5, 9, 'DIngDIng');
  assert.ok(exact, 'guide found under its own spelling');
  assert.ok(sheet, 'guide found under the sheet spelling');
  assert.equal(sheet.guide.coach, exact.guide.coach);
});

test('a different coach never picks up the DingDing guide', () => {
  assert.equal(guideFor(5, 9, 'Ding'), null);
  assert.equal(guideFor(5, 9, 'Data'), null);
});

test('mocks match coach names regardless of case', () => {
  assert.ok(mockFor('Ning', 'Calvin'));
  assert.ok(mockFor('ning', 'CALVIN'));
  assert.equal(mockFor('Ning', 'Taro'), null);
});
