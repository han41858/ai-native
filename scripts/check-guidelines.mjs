import { readFileSync, statSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const source = readFileSync('AGENTS.md', 'utf8');
assert.match(source, /^# AGENTS\.md\n/);
assert.match(source, /^## 작업 원칙$/m);
assert.doesNotMatch(source, /<!--\s*ai-native:|^(?:<<<<<<<|=======|>>>>>>>)/m);
const references = [...source.matchAll(/\]\((?!https?:\/\/|#)([^)#]+)(?:#[^)]*)?\)/g)];
assert.ok(references.length > 0);
for (const [, path] of references) {
  assert.match(path, /^docs\/[a-z0-9-]+\.md$/);
  assert.ok(statSync(path).isFile() && readFileSync(path, 'utf8').trim().length > 0);
}
