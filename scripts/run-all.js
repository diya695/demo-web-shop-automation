// Runs UI (q1 -> q2 -> q3) and then API suite; generates all reports.
const { spawnSync } = require('child_process');
const ui = spawnSync('node', ['scripts/run-ui.js'], { stdio: 'inherit', shell: true });
const api = spawnSync('node', ['scripts/run-api.js'], { stdio: 'inherit', shell: true });
process.exit(ui.status === 0 && api.status === 0 ? 0 : 1);
