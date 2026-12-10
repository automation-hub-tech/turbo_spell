import assert from 'node:assert/strict';
import { cloudConfigFromEnv, interpretFamilyBody } from '../src/data/familyCloudParse.ts';

assert.equal(cloudConfigFromEnv({}), null);
assert.equal(cloudConfigFromEnv({ url: 'http://example.test', anonKey: 'x' }), null);
assert.equal(cloudConfigFromEnv({ url: 'https://idcpegmwgwbzbltpdppk.supabase.co/', anonKey: '  ' }), null);

const config = cloudConfigFromEnv({
  url: 'https://idcpegmwgwbzbltpdppk.supabase.co/',
  anonKey: 'anon-placeholder',
});
assert.equal(config?.url, 'https://idcpegmwgwbzbltpdppk.supabase.co');
assert.equal(config?.anonKey, 'anon-placeholder');

assert.deepEqual(interpretFamilyBody(404, { code: 'PGRST205' }), { kind: 'unavailable' });
assert.deepEqual(interpretFamilyBody(401, { message: 'no' }), { kind: 'unavailable' });
assert.deepEqual(interpretFamilyBody(200, []), { kind: 'empty' });
assert.deepEqual(interpretFamilyBody(200, [{ updated_at: '2026-12-09T00:00:00Z', data: { version: 1 } }]), {
  kind: 'payload',
  payload: { version: 1 },
});

console.log('family cloud ok');
