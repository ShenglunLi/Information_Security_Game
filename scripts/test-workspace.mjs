import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const findTests = (directory, cwd) => readdirSync(path.join(cwd, directory)).filter(name => name.endsWith('.test.mjs')).map(name => path.join(directory, name));
// The original tests launch their compiler relative to cwd; preserve that contract.
const storyRoot = path.join(root, 'projects/story-game');
for (const [label, cwd, files] of [
  ['原故事版', storyRoot, findTests('tests', storyRoot)],
  ['快速版與工作區', root, [...findTests('tests', root), ...findTests('projects/security-quiz/tests', root)]]
]) {
  console.log(`\n${label}`);
  const result = spawnSync(process.execPath, ['--test', ...files], { cwd, stdio: 'inherit' });
  if (result.error) { console.error(result.error.message); process.exit(1); }
  if (result.status !== 0) process.exit(result.status || 1);
}
