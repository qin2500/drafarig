// The curated DingDing-vs-Calvin mock (lib/mocks/9v8.mjs): found under both spellings of the coach's name, validates against
// the app's mechanics, main team plus three variants of six legal-looking sets.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mech } from './calc-helpers.mjs';
import { validateMock, mockFor, MOCKS } from '../lib/mocks/index.mjs';
import { parseTeamQuick } from '../lib/paste.mjs';
import dingding from '../lib/mocks/9v8.mjs';

test('the DingDing mock is matched by name, also under the sheet spelling "DIngDIng"', () => {
  assert.ok(MOCKS.includes(dingding));
  for (const name of ['DingDing', 'DIngDIng']) assert.equal(mockFor(name, 'Calvin', { mech })?.mock.seat, 9, name);
  assert.equal(mockFor('Calvin', 'DingDing', { mech }), null);
});

test('the DingDing mock validates with no problems: three variants, every team parses to six with four moves, items unique', () => {
  const { mock, problems } = validateMock(dingding, mech);
  assert.deepEqual(problems, []);
  assert.deepEqual([mock.coach, mock.vs, mock.vsSeat, mock.variants.length, mock.pilotNotes.leads.length, mock.pilotNotes.back.length], ['DingDing', 'Calvin', 8, 3, 3, 2]);
  assert.equal(mock.calcs.length, dingding.calcs.length);
  for (const t of [mock.team, ...mock.variants.map((v) => v.team)]) {
    const sets = parseTeamQuick(t, { mech, side: 'theirs' }).sets.map((s) => s.set).filter(Boolean);
    assert.equal(sets.length, 6, 'the six parse');
    assert.ok(sets.every((s) => s.moves.filter(Boolean).length === 4), 'four moves each');
    assert.equal(new Set(sets.map((s) => s.item)).size, 6, 'item clause');
  }
});
