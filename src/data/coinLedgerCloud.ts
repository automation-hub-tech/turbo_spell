import {
  entryToRow,
  rowToTagged,
  type TaggedEntry,
} from './coinLedger';
import type { CloudConfig } from './familyCloudParse';

export type LedgerPull =
  | { kind: 'empty' }
  | { kind: 'rows'; rows: TaggedEntry[] }
  | { kind: 'unavailable' };

function headers(config: CloudConfig, extra?: Record<string, string>): HeadersInit {
  return {
    apikey: config.anonKey,
    Authorization: `Bearer ${config.anonKey}`,
    Accept: 'application/json',
    ...extra,
  };
}

export function interpretLedgerBody(status: number, body: unknown): LedgerPull {
  if (status !== 200 || !Array.isArray(body)) return { kind: 'unavailable' };
  if (body.length === 0) return { kind: 'empty' };
  const rows: TaggedEntry[] = [];
  for (const item of body) {
    const tagged = rowToTagged(item);
    if (tagged) rows.push(tagged);
  }
  return { kind: 'rows', rows };
}

export async function pullCoinLedger(config: CloudConfig): Promise<LedgerPull> {
  try {
    const response = await fetch(
      `${config.url}/rest/v1/spell_coin_ledger?select=id,child_id,amount,happened_at,kind,word_id,word_display,note,day&order=happened_at.asc&limit=2000`,
      { headers: headers(config), signal: AbortSignal.timeout(8000) },
    );
    const body: unknown = await response.json().catch(() => null);
    return interpretLedgerBody(response.status, body);
  } catch {
    return { kind: 'unavailable' };
  }
}

export async function insertCoinLedger(config: CloudConfig, items: TaggedEntry[]): Promise<boolean> {
  if (items.length === 0) return true;
  try {
    const response = await fetch(`${config.url}/rest/v1/spell_coin_ledger?on_conflict=id`, {
      method: 'POST',
      headers: headers(config, {
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates,return=minimal',
      }),
      body: JSON.stringify(items.map(entryToRow)),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
