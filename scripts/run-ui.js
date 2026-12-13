// Runs Playwright tests, then ALWAYS generates the Allure report (even if tests fail).
const { spawnSync } = require('child_process');
const fs = require('fs');

fs.rmSync('allure-results', { recursive: true, force: true });
const args = process.argv.slice(2);
const run = spawnSync('npx', ['playwright', 'test', ...args], { stdio: 'inherit', shell: true });
spawnSync('npx', ['allure', 'generate', 'allure-results', '--clean', '-o', 'allure-report/ui'],
  { stdio: 'inherit', shell: true });
console.log('\nAllure report : allure-report/ui  (open with: npm run report:ui:open)');
console.log('HTML report   : playwright-report (open with: npm run report:html:open)\n');
process.exit(run.status === null ? 1 : run.status);
