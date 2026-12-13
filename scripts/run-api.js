// Runs the Postman collection via Newman, then ALWAYS generates HTML + Allure reports.
const { spawnSync } = require('child_process');
const fs = require('fs');

fs.rmSync('allure-results-api', { recursive: true, force: true });
fs.mkdirSync('reports/api', { recursive: true });

const run = spawnSync('npx', [
  'newman', 'run', 'api-tests/DemoWebShop-Users.postman_collection.json',
  '-r', 'cli,htmlextra,allure',
  '--reporter-htmlextra-export', 'reports/api/api-report.html',
  '--reporter-allure-export', 'allure-results-api',
], { stdio: 'inherit', shell: true });

spawnSync('npx', ['allure', 'generate', 'allure-results-api', '--clean', '-o', 'allure-report/api'],
  { stdio: 'inherit', shell: true });
console.log('\nHTML report   : reports/api/api-report.html');
console.log('Allure report : allure-report/api  (open with: npm run report:api:open)\n');
process.exit(run.status === null ? 1 : run.status);
