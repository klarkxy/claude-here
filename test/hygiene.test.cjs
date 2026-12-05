'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');

test('package stays zero-dependency and ships expected files', () => {
  const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(Object.keys(pkg.dependencies ?? {}).length, 0);
  for (const entry of ['bin/claude-here.cjs', 'asset/screenshot.png', 'README.md', 'README.zh.md', 'LICENSE']) {
    assert.ok(existsSync(path.join(ROOT, entry)), `Missing required file: ${entry}`);
  }
});

test('CLI entrypoint passes syntax check', () => {
  execFileSync(process.execPath, ['--check', path.join(ROOT, 'bin/claude-here.cjs')], { stdio: 'pipe' });
});
