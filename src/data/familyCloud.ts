import type { AppData } from '../types';
import { normalizeAppData } from './repository';
import { cloudConfigFromEnv, interpretFamilyBody, type CloudConfig } from './familyCloudParse';

/** The only cloud row. Both children and the word list live inside `data`. */
export const FAMILY_ROW_ID = 'family';

export type { CloudConfig };
export { cloudConfigFromEnv };

export type PullResult =
  | { kind: 'unconfigured' }
  | { kind: 'empty' }
  | { kind: 'data'; data: AppData }
  | { kind: 'unavailable' };

export function readCloudConfig(): CloudConfig | null {
  return cloudConfigFromEnv({
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  });
}

export function interpretPull(status: number, body: unknown): PullResult {
  const parsed = interpretFamilyBody(status, body);
  if (parsed.kind === 'payload') return { kind: 'data', data: normalizeAppData(parsed.payload) };
  return parsed;
}

function headers(config: CloudConfig, extra?: Record<string, string>): HeadersInit {
  return {
    apikey: config.anonKey,
    Authorization: `Bearer ${config.anonKey}`,
    Accept: 'application/json',
    ...extra,
  };
}

export async function pullFamily(config: CloudConfig): Promise<PullResult> {
  try {
    const response = await fetch(
      `${config.url}/rest/v1/spell_family?id=eq.${FAMILY_ROW_ID}&select=data,updated_at`,
      { headers: headers(config), signal: AbortSignal.timeout(8000) },
    );
    const body: unknown = await response.json().catch(() => null);
    return interpretPull(response.status, body);
  } catch {
    return { kind: 'unavailable' };
  }
}

export async function pushFamily(config: CloudConfig, data: AppData): Promise<boolean> {
  try {
    const response = await fetch(`${config.url}/rest/v1/spell_family?on_conflict=id`, {
      method: 'POST',
      headers: headers(config, {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      }),
      body: JSON.stringify({ id: FAMILY_ROW_ID, data: normalizeAppData(data) }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
