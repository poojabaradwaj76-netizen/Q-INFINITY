import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const frontendDir = path.join(rootDir, 'frontend');
const firebaseDir = path.join(rootDir, 'firebase');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

if (fs.existsSync(frontendDir)) {
  fs.cpSync(frontendDir, distDir, { recursive: true, force: true });
}
if (fs.existsSync(firebaseDir)) {
  fs.cpSync(firebaseDir, path.join(distDir, 'firebase'), { recursive: true, force: true });
}

console.log('[Q-INFINITY build] Built frontend assets to dist/');
