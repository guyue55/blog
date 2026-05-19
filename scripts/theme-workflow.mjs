import { spawnSync } from 'node:child_process';

const steps = [
  ['node', ['scripts/sync-theme-registry.mjs']],
  ['node', ['scripts/generate-theme-css.mjs']],
  ['node', ['scripts/check-theme-system.mjs']],
  ['node', ['scripts/check-theme-drift.mjs']],
  ['node', ['scripts/check-theme-quality.mjs']],
];

for (const [cmd, args] of steps) {
  const label = `${cmd} ${args.join(' ')}`;
  console.log(`$ ${label}`);
  const result = spawnSync(cmd, args, {
    cwd: process.cwd(),
    stdio: 'inherit',
  });

  if (result.status !== 0) {
    console.error(`Theme workflow failed at: ${label}`);
    process.exit(result.status ?? 1);
  }
}

console.log('Theme workflow passed.');
