import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const folders = ['frontend/js', 'backend', 'quantum-service', 'firebase', 'scripts'];

function collectJsFiles(dir) {
  let files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(collectJsFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      files.push(full);
    }
  }
  return files;
}

let checked = 0;
for (const folder of folders) {
  const files = collectJsFiles(path.join(rootDir, folder));
  for (const file of files) {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    checked += 1;
  }
}

console.log(`[Q-INFINITY lint] Syntax check passed for ${checked} JavaScript files.`);
