// Consulta o Siconfi e grava data/municipios.json.
// Uso: npm run municipios -- 3529401 3551009   (códigos do IBGE; sem códigos, atualiza todos)
import { readFile, writeFile } from 'node:fs/promises';
import {
  ANOS_ESTOQUE, ANOS_RECEITA, EXERCICIO, conferirReceita, montarMunicipio, urlDca, urlDcaReceitas, urlMsc,
} from './municipios/siconfi.js';

const arquivo = new URL('../data/municipios.json', import.meta.url);
const atuais = new Map(JSON.parse(await readFile(arquivo, 'utf8')).map((item) => [item.ibge, item]));
const pedidos = process.argv.slice(2).map(Number);
if (pedidos.some((codigo) => !/^\d{7}$/.test(String(codigo)))) {
  throw new Error('Informe códigos do IBGE com 7 dígitos.');
}
const consultadoEm = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

async function consultar(url) {
  const resposta = await fetch(url, { signal: AbortSignal.timeout(90_000) });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status} em ${url}`);
  return resposta.json();
}

async function consultarMsc(ibge, ano) {
  const items = [];
  let pagina;
  do {
    pagina = await consultar(urlMsc(ibge, ano, items.length));
    items.push(...pagina.items);
  } while (pagina.hasMore && pagina.items.length);
  return { items };
}

let falhas = 0;
for (const ibge of pedidos.length ? pedidos : atuais.keys()) {
  try {
    const porAno = async (anos, consulta) =>
      Object.fromEntries(await Promise.all(anos.map(async (ano) => [ano, await consulta(ano)])));
    const [dca, msc] = await Promise.all([
      porAno(ANOS_ESTOQUE, (ano) => consultar(urlDca(ibge, ano))),
      porAno(ANOS_RECEITA, (ano) => consultarMsc(ibge, ano)),
    ]);
    const municipio = montarMunicipio({ ibge, dca, msc, consultadoEm });
    conferirReceita(municipio.receita[EXERCICIO], (await consultar(urlDcaReceitas(ibge, EXERCICIO))).items);
    atuais.set(ibge, municipio);
    console.log(`${municipio.nome}/${municipio.uf}`);
  } catch (erro) {
    falhas += 1;
    console.error(`${ibge}: ${erro.message}`);
  }
}

const ordenados = [...atuais.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
await writeFile(arquivo, `${JSON.stringify(ordenados, null, 2)}\n`);
console.log(`${ordenados.length} municípios em data/municipios.json. Falhas: ${falhas}.`);
if (falhas) process.exitCode = 1;
