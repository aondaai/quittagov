import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { academyPages, siteUrl } from './academy.js';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const publicFiles = [
  'index.html',
  '404.html',
  'privacidade/index.html',
  'diagnostico-divida-ativa-municipal/index.html',
  'robots.txt',
  'd839b8d48b581e602f741499eae64435.txt',
  'css/academy.css',
  'css/components.css',
  'css/diagnostico.css',
  'css/gov.css',
  'css/tokens.css',
  'js/main.js',
  'js/diagnostico.js',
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

for (const { path, html } of academyPages) {
  const directory = new URL(path.slice(1), dist);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}

const sitemapEntries = ['/', '/diagnostico-divida-ativa-municipal/', ...academyPages.map(({ path }) => path)]
  .map((path) => {
    const lastmod = academyPages.find((page) => page.path === path)?.lastmod;
    return `  <url><loc>${new URL(path, siteUrl)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  })
  .join('\n');
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`);

const guides = academyPages.filter(({ title }) => title);
await writeFile(new URL('llms.txt', dist), `# Quitta Gov

> Assessoria para prefeituras na gestão da dívida ativa municipal: diagnóstico da carteira,
> classificação por recuperabilidade, ajuste para perdas e cobrança. Iniciativa privada independente.

## Páginas principais

- [Início](${siteUrl}/): como a Quitta Gov apoia Fazenda, Procuradoria e Controladoria.
- [Diagnóstico da dívida ativa](${siteUrl}/diagnostico-divida-ativa-municipal/): solicitação de diagnóstico preliminar da carteira municipal.
- [Quitta](https://quitta.ai/): recuperação de crédito para empresas não bancárias.

## Academy: guias de dívida ativa municipal

${guides.map(({ path, title, description }) => `- [${title}](${new URL(path, siteUrl)}): ${description}`).join('\n')}
`);

console.log(`${publicFiles.length + academyPages.length + 2} arquivos estáticos em dist/.`);
