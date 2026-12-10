export type CloudConfig = {
  url: string;
  anonKey: string;
};

export type FamilyBody =
  | { kind: 'empty' }
  | { kind: 'unavailable' }
  | { kind: 'payload'; payload: unknown };

export function cloudConfigFromEnv(env: { url?: string; anonKey?: string }): CloudConfig | null {
  const url = env.url?.trim().replace(/\/+$/, '') ?? '';
  const anonKey = env.anonKey?.trim() ?? '';
  if (!url.startsWith('https://') || !anonKey) return null;
  return { url, anonKey };
}

/** Read a PostgREST response without touching the word bank. */
export function interpretFamilyBody(status: number, body: unknown): FamilyBody {
  if (status !== 200 || !Array.isArray(body)) return { kind: 'unavailable' };
  if (body.length === 0) return { kind: 'empty' };
  const row = body[0];
  if (typeof row !== 'object' || row === null || !('data' in row)) return { kind: 'unavailable' };
  return { kind: 'payload', payload: (row as { data: unknown }).data };
}
