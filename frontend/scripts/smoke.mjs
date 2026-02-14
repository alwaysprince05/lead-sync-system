const run = async () => {
  const res = await fetch('http://localhost:3000/');
  if (!res.ok) {
    throw new Error(`Frontend returned status ${res.status}`);
  }
  const html = await res.text();
  if (!html.includes('Lead Sync + Notes System')) {
    throw new Error('Title not found on homepage');
  }
  console.log('Frontend smoke test passed');
};

run().catch((e) => {
  console.error('Frontend smoke test failed:', e.message);
  process.exit(1);
});
