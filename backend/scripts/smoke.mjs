import assert from 'node:assert';

const base = 'http://localhost:5001';

const get = async (path) => {
  const res = await fetch(`${base}${path}`);
  return { status: res.status, json: await res.json() };
};

const post = async (path, body) => {
  const res = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  return { status: res.status, json: await res.json() };
};

const run = async () => {
  // Health
  const health = await get('/health');
  assert.equal(health.status, 200, 'Health endpoint should return 200');

  // AI summary endpoint
  const summary = await post('/api/notes/summary', { note: 'Client is interested in premium plan; follow up next week.' });
  assert.equal(summary.status, 200, 'Summary endpoint should return 200');
  assert.equal(summary.json.success, true, 'Summary response success true');
  assert.ok(summary.json.data.summary && typeof summary.json.data.summary === 'string', 'Summary should be string');
  assert.ok(summary.json.data.summary.split(/\s+/).length <= 20, 'Summary must be <= 20 words');

  // Create note with provided summary
  const create = await post('/api/notes', {
    leadEmail: 'smoke@test.com',
    note: 'Test note from smoke suite',
    generateSummary: false,
    summary: 'Test note summary'
  });
  assert.ok(create.status >= 200 && create.status < 300, `Create note should return 2xx, got ${create.status}`);
  assert.equal(create.json.success, true, 'Create note success true');

  console.log('Smoke tests passed');
};

run().catch((e) => {
  console.error('Smoke tests failed:', e);
  process.exit(1);
});
