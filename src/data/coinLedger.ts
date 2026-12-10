import type { ChildId, ChildState, CoinEntry, CoinKind } from '../types.ts';

export type TaggedEntry = {
  childId: ChildId;
  entry: CoinEntry;
};

const KINDS: readonly CoinKind[] = ['word', 'garage', 'adjust', 'opening', 'reset'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim().slice(0, max);
  return trimmed || undefined;
}

export function ledgerSum(entries: readonly CoinEntry[]): number {
  return entries.reduce((total, entry) => total + entry.amount, 0);
}

export function sortLedger(entries: readonly CoinEntry[]): CoinEntry[] {
  return [...entries].sort(
    (a, b) => a.happenedAt.localeCompare(b.happenedAt) || a.id.localeCompare(b.id),
  );
}

export function openingEntry(childId: ChildId, amount: number): CoinEntry {
  return {
    id: `opening-${childId}`,
    amount,
    happenedAt: '2026-12-09T00:00:00.000+08:00',
    kind: 'opening',
    note: '原本結餘',
    day: '2026-12-09',
  };
}

export function sanitizeEntry(value: unknown): CoinEntry | null {
  if (!isRecord(value)) return null;
  const id = cleanText(value.id, 80);
  const kind = KINDS.find((item) => item === value.kind);
  const amount = typeof value.amount === 'number' ? value.amount : Number(value.amount);
  const happenedAt = cleanText(value.happenedAt, 40);
  if (!id || !kind || !happenedAt) return null;
  if (!Number.isInteger(amount) || amount === 0 || amount < -99999 || amount > 99999) return null;
  const day = cleanText(value.day, 10);
  return {
    id,
    amount,
    happenedAt,
    kind,
    wordId: cleanText(value.wordId, 80),
    wordDisplay: cleanText(value.wordDisplay, 80),
    note: cleanText(value.note, 80),
    day: day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : undefined,
  };
}

/** Ledger rows win. A stored coin number becomes one opening row only when there is no history. */
export function sanitizeLedger(value: unknown, childId: ChildId, legacyCoins: number): CoinEntry[] {
  const entries: CoinEntry[] = [];
  if (Array.isArray(value)) {
    for (const item of value) {
      const entry = sanitizeEntry(item);
      if (entry) entries.push(entry);
    }
  }
  const unique: CoinEntry[] = [];
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.id)) continue;
    seen.add(entry.id);
    unique.push(entry);
  }
  if (unique.length === 0 && legacyCoins > 0) unique.push(openingEntry(childId, legacyCoins));
  return sortLedger(unique);
}

/**
 * Remote rows are the shared history. A local opening row is only a migration
 * for a browser that still has a stored balance and no rows yet, so it is
 * dropped once the cloud already has history. Other local-only rows stay.
 */
export function reconcileLedger(local: readonly CoinEntry[], remote: readonly CoinEntry[]): CoinEntry[] {
  if (remote.length === 0) return sortLedger(local);
  const remoteIds = new Set(remote.map((entry) => entry.id));
  const extras = local.filter((entry) => !remoteIds.has(entry.id) && entry.kind !== 'opening');
  return sortLedger([...remote, ...extras]);
}

export function appendEntry(child: ChildState, entry: CoinEntry): ChildState {
  if (child.ledger.some((item) => item.id === entry.id)) {
    return { ...child, coins: ledgerSum(child.ledger) };
  }
  const ledger = sortLedger([...child.ledger, entry]);
  return { ...child, ledger, coins: ledgerSum(ledger) };
}

export function entryToRow(item: TaggedEntry): {
  id: string;
  child_id: ChildId;
  amount: number;
  happened_at: string;
  kind: CoinKind;
  word_id: string | null;
  word_display: string | null;
  note: string | null;
  day: string | null;
} {
  return {
    id: item.entry.id,
    child_id: item.childId,
    amount: item.entry.amount,
    happened_at: item.entry.happenedAt,
    kind: item.entry.kind,
    word_id: item.entry.wordId ?? null,
    word_display: item.entry.wordDisplay ?? null,
    note: item.entry.note ?? null,
    day: item.entry.day ?? null,
  };
}

export function rowToTagged(value: unknown): TaggedEntry | null {
  if (!isRecord(value)) return null;
  const childId = value.child_id === 'darren' || value.child_id === 'jasper' ? value.child_id : null;
  if (!childId) return null;
  const entry = sanitizeEntry({
    id: value.id,
    amount: value.amount,
    happenedAt: value.happened_at,
    kind: value.kind,
    wordId: value.word_id,
    wordDisplay: value.word_display,
    note: value.note,
    day: value.day,
  });
  if (!entry) return null;
  return { childId, entry };
}
