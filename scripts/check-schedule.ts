import assert from 'node:assert/strict';
import { SCHEDULE_START, wordForDate } from '../src/data/schedule.ts';
import { SEED_WORDS } from '../src/data/words.ts';
import { SHORT_A_SOUND, letterName, phonicsVoice } from '../src/speech/speak.ts';

const first = wordForDate(SCHEDULE_START, SEED_WORDS, {});
assert.equal(first?.id, 'hand');
assert.equal(first?.display, 'Hand');
assert.equal(first?.plural, undefined);
assert.equal(first?.chinese, '手');
assert.equal(first?.english, 'hand');

assert.equal(SCHEDULE_START, '2026-12-09');

const second = wordForDate('2026-12-10', SEED_WORDS, {});
assert.equal(second?.id, 'head');

const overridden = wordForDate(SCHEDULE_START, SEED_WORDS, { '2026-12-09': 'nose' });
assert.equal(overridden?.id, 'nose');

const before = wordForDate('2026-12-08', SEED_WORDS, {});
assert.equal(before?.id, 'hand');

assert.ok(SEED_WORDS.length >= 28, `expected several weeks of words, got ${SEED_WORDS.length}`);
assert.equal(SEED_WORDS[0]?.category, '身體部位');

assert.equal(letterName('a'), 'ay');
assert.equal(letterName('h'), 'aitch');
for (const id of ['black', 'cat', 'rabbit', 'dad', 'baby', 'bag']) {
  const item = SEED_WORDS.find((word) => word.id === id);
  const chunk = item?.phonics.find((part) => part.grapheme === 'a');
  assert.equal(chunk?.speak, SHORT_A_SOUND, `${id} short a`);
  assert.equal(phonicsVoice('a', 'ay'), SHORT_A_SOUND);
  assert.equal(phonicsVoice('and', 'and'), 'and');
}

console.log(`schedule ok: ${SCHEDULE_START} = ${first?.display} (${first?.chinese}), ${SEED_WORDS.length} words`);
