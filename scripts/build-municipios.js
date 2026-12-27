import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { calcularRelatorio } from './municipios/modelo.js';
import {
  caminhoLista, caminhoMunicipio, caminhoRelatorio, extrairMoldura, paginaLista, paginaMunicipio, paginaRelatorio,
} from './municipios/paginas.js';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const lerJson = async (arquivo) => JSON.parse(await readFile(new URL(arquivo, root), 'utf8'));

const municipios = await lerJson('data/municipios.json');
const tcesp = await lerJson('data/tcesp-divida-ativa.json');
const moldura = extrairMoldura(await readFile(new URL('diagnostico-divida-ativa-municipal/index.html', dist), 'utf8'));

const paginas = [{ caminho: caminhoLista, html: paginaLista(municipios, moldura) }];
for (const municipio of municipios) {
  const relatorio = calcularRelatorio(municipio, tcesp[municipio.ibge]);
  paginas.push(
    { caminho: caminhoMunicipio(municipio), html: paginaMunicipio(relatorio, moldura) },
    { caminho: caminhoRelatorio(municipio), html: paginaRelatorio(relatorio, moldura) },
  );
}

for (const { caminho, html } of paginas) {
  const pasta = new URL(caminho.slice(1), dist);
  await mkdir(pasta, { recursive: true });
  await writeFile(new URL('index.html', pasta), html);
}
for (const arquivo of ['css/municipios.css', 'js/municipio.js', 'js/municipios-busca.js', 'js/relatorio.js']) {
  await copyFile(new URL(arquivo, root), new URL(arquivo, dist));
}

// O relatório tem noindex e fica fora do sitemap.
const urls = [caminhoLista, ...municipios.map(caminhoMunicipio)]
  .map((caminho) => `  <url><loc>https://quitta.org${caminho}</loc></url>`).join('\n');
await writeFile(new URL('sitemap-municipios.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

console.log(`${paginas.length} páginas de ${municipios.length} municípios em dist/municipios/.`);
