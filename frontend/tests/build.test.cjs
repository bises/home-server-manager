const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('production bundle includes the application entry and offline assets', () => {
  const html = fs.readFileSync(path.join('build', 'index.html'), 'utf8');
  const match = html.match(/src="([^"]+\.js)"/);
  assert.ok(match, 'production HTML must load the application JavaScript');
  assert.ok(fs.existsSync(path.join('build', match[1].replace(/^\//, ''))));
  for (const file of ['manifest.json', 'service-worker.js']) {
    assert.ok(fs.existsSync(path.join('build', file)), `${file} must be present`);
  }
});