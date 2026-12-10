import {
  ledgerSum,
  openingEntry,
  reconcileLedger,
  rowToTagged,
  sanitizeEntry,
  sanitizeLedger,
} from '../src/data/coinLedger.ts';

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

const darrenOpening = sanitizeLedger(undefined, 'darren', 4);
assert(darrenOpening.length === 1, 'legacy coins become one opening row');
assert(darrenOpening[0]?.id === 'opening-darren', 'Darren opening id');
assert(ledgerSum(darrenOpening) === 4, 'opening sum is the old balance');

const jasperOpening = openingEntry('jasper', 2);
assert(jasperOpening.id === 'opening-jasper', 'Jasper opening stays separate');
assert(jasperOpening.day === '2026-12-09', 'day 1 stays 2026-12-09');

const history = sanitizeLedger(
  [
    { id: 'coin-word', amount: 3, happenedAt: '2026-12-10T02:00:00.000Z', kind: 'word', day: '2026-12-10' },
    { id: 'coin-garage', amount: -1, happenedAt: '2026-12-10T03:00:00.000Z', kind: 'garage', note: '貼紙' },
    { id: 'coin-word', amount: 9, happenedAt: '2026-12-10T04:00:00.000Z', kind: 'word' },
  ],
  'darren',
  99,
);
assert(history.length === 2, 'duplicate ids collapse and a stored balance is ignored');
assert(ledgerSum(history) === 2, 'total is the sum of the rows');

assert(sanitizeEntry({ id: 'x', amount: 0, happenedAt: 't', kind: 'word' }) === null, 'zero is not a row');
assert(sanitizeLedger([], 'jasper', 0).length === 0, 'zero coins and no rows stay empty');

const remote = [
  {
    id: 'coin-head',
    amount: 3,
    happenedAt: '2026-12-10T02:00:00.000Z',
    kind: 'word' as const,
    wordDisplay: 'Head',
    day: '2026-12-10',
  },
];
const kept = reconcileLedger([...darrenOpening, ...remote], remote);
assert(kept.length === 1 && kept[0]?.id === 'coin-head', 'cloud history drops a local opening');
assert(ledgerSum(kept) === 3, 'cloud sum is the total');

const offline = reconcileLedger(
  [
    ...remote,
    {
      id: 'coin-sticker',
      amount: -2,
      happenedAt: '2026-12-10T05:00:00.000Z',
      kind: 'garage',
      note: '貼紙',
    },
  ],
  remote,
);
assert(offline.length === 2 && ledgerSum(offline) === 1, 'a local garage row is kept and uploaded later');
assert(reconcileLedger(darrenOpening, []).length === 1, 'an empty cloud keeps the opening row');

const tagged = rowToTagged({
  id: 'coin-head',
  child_id: 'jasper',
  amount: 3,
  happened_at: '2026-12-10T02:00:00.000Z',
  kind: 'word',
  word_id: 'head',
  word_display: 'Head',
  note: null,
  day: '2026-12-10',
});
assert(tagged?.childId === 'jasper' && tagged.entry.wordDisplay === 'Head', 'a table row maps onto Jasper');
assert(rowToTagged({ id: 'x', child_id: 'sam', amount: 1, happened_at: 't', kind: 'word' }) === null, 'unknown child is dropped');

console.log('ledger checks passed');
