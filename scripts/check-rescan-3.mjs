import { spawnSync } from 'node:child_process';

const commands = [
  ['node', 'scripts/check-content.mjs'],
  ['node', 'scripts/check-content-relations.mjs'],
  ['node', 'scripts/check-seo-base.mjs'],
  ['node', 'scripts/check-ui-consistency.mjs'],
  ['node', 'scripts/check-mobile-ux.mjs'],
  ['node', 'scripts/check-mobile-coverage.mjs'],
  ['node', 'scripts/check-mobile-visual-comfort.mjs'],
  ['node', 'scripts/check-deploy-config.mjs'],
  ['node', 'scripts/audit-project.mjs'],
  ['node', 'scripts/scan-project.mjs'],
  ['node', 'scripts/validate-project.mjs'],
  ['node', 'scripts/check-architecture.mjs'],
  ['node', 'scripts/check-imports.mjs'],
  ['node', 'scripts/check-config.mjs'],
  ['node', 'scripts/check-production-readiness.mjs'],
];

let failed = false;

for (let round = 1; round <= 3; round += 1) {
  console.log(`Rescan round ${round}/3`);

  for (const command of commands) {
    const label = command.join(' ');
    const result = spawnSync(command[0], command.slice(1), {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: 'pipe',
    });

    if (result.stdout?.trim()) console.log(result.stdout.trim());
    if (result.stderr?.trim()) console.error(result.stderr.trim());

    if (result.status !== 0) {
      failed = true;
      console.error(`Command failed in round ${round}: ${label}`);
      break;
    }
  }

  if (failed) break;
}

if (failed) {
  process.exit(1);
}

console.log('3-round rescan passed.');
console.log('Note: npm run thorough:check remains available as a separate 10-pass deep scan when needed.');
