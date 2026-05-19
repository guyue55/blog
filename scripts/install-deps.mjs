import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const hasLockfile = fs.existsSync('package-lock.json');
const command = hasLockfile ? ['npm', ['ci']] : ['npm', ['install']];

console.log(hasLockfile ? 'package-lock.json found. Running npm ci.' : 'package-lock.json not found. Running npm install.');

const result = spawnSync(command[0], command[1], {
  cwd: process.cwd(),
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
