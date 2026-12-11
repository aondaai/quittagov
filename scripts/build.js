import { copyFile, mkdir, rm } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const publicFiles = [
  'index.html',
  '404.html',
  'privacidade/index.html',
  'robots.txt',
  'sitemap.xml',
  'css/components.css',
  'css/gov.css',
  'css/tokens.css',
  'js/main.js',
  'js/rating.js',
  'js/simulator.js',
  'assets/favicon.svg',
  'assets/icon-180.png',
  'assets/og-quitta-gov.png',
  'assets/cartilha-tcesp.webp',
  'assets/q-mark.svg',
  'assets/fonts/OFL-Geist-Mono.txt',
  'assets/fonts/OFL-Gloock.txt',
  'assets/fonts/OFL-Outfit.txt',
  'assets/fonts/geist-mono-latin.woff2',
  'assets/fonts/gloock-latin-400.woff2',
  'assets/fonts/outfit-latin.woff2',
];

await rm(dist, { recursive: true, force: true });
for (const file of publicFiles) {
  const destination = new URL(file, dist);
  await mkdir(new URL('.', destination), { recursive: true });
  await copyFile(new URL(file, root), destination);
}

console.log(`${publicFiles.length} arquivos estáticos em dist/.`);
