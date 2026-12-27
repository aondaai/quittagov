import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { calcularRelatorio, reais } from '../scripts/municipios/modelo.js';
import { extrairMoldura, paginaLista, paginaMunicipio, paginaRelatorio } from '../scripts/municipios/paginas.js';
import { conferirReceita, criarSlug, extrairEstoque, montarMunicipio, nomeEUf } from '../scripts/municipios/siconfi.js';

const root = new URL('../', import.meta.url);
const lerJson = async (arquivo) => JSON.parse(await readFile(new URL(arquivo, root), 'utf8'));
const amostra = await lerJson('tests/fixtures/siconfi-maua.json');
const municipios = await lerJson('data/municipios.json');
const tcesp = await lerJson('data/tcesp-divida-ativa.json');
const moldura = extrairMoldura(await readFile(new URL('diagnostico-divida-ativa-municipal/index.html', root), 'utf8'));

const maua = montarMunicipio({ ibge: 3529401, dca: amostra.dca, msc: amostra.msc, consultadoEm: '2026-12-27' });
const porSlug = (slug) => municipios.find((municipio) => municipio.slug === slug);
const relatorioDe = (slug) => calcularRelatorio(porSlug(slug), tcesp[porSlug(slug).ibge]);

test('extrai das respostas do Siconfi os mesmos números gravados para Mauá', () => {
  assert.deepEqual(maua, porSlug('maua-sp'));
  assert.equal(maua.receita[2025].dividaAtiva, 54_681_408.07);
  assert.equal(maua.estoque[2025].tributaria, 2_928_395_041.36);
});

test('confere a receita da matriz contra o balanço e recusa página incompleta', () => {
  conferirReceita(maua.receita[2025], amostra.receitas);
  assert.throws(
    () => conferirReceita({ tributariaPropria: maua.receita[2025].tributariaPropria * 0.9 }, amostra.receitas),
    /difere 10,?\.?0?%/,
  );
});

test('recusa município sem os três balanços ou as duas matrizes', () => {
  assert.throws(
    () => montarMunicipio({ ibge: 1, dca: { ...amostra.dca, 2023: { items: [] } }, msc: amostra.msc }),
    /ainda não tem balanço de 2023/,
  );
});

test('lê nome, UF e endereço da página', () => {
  assert.deepEqual(nomeEUf('Prefeitura Municipal de Embu das Artes - SP'), { nome: 'Embu das Artes', uf: 'SP' });
  assert.deepEqual(nomeEUf('Prefeitura Municipal do Rio de Janeiro - RJ'), { nome: 'Rio de Janeiro', uf: 'RJ' });
  assert.equal(criarSlug('São João del-Rei', 'MG'), 'sao-joao-del-rei-mg');
  assert.equal(criarSlug("Santa Bárbara d'Oeste", 'SP'), 'santa-barbara-d-oeste-sp');
});

test('trata o ajuste para perdas como valor positivo, qualquer que seja o sinal declarado', () => {
  assert.equal(extrairEstoque([{ cod_conta: 'P1.2.1.1.1.99.00', valor: -10 }]).ajuste, 10);
  assert.equal(extrairEstoque([{ cod_conta: 'P1.2.1.1.1.99.00', valor: 10 }]).ajuste, 10);
});

test('calcula a recuperação sobre o saldo que abriu o ano, descontado o ajuste', () => {
  const relatorio = relatorioDe('maua-sp');
  assert.equal(relatorio.taxa.toFixed(2), '1.44');
  assert.equal(relatorio.taxaBruta.toFixed(2), '1.34');
  assert.equal(relatorio.recuperacaoAnterior.taxa.toFixed(2), '1.35');
  assert.equal(Math.round(relatorio.ateReferencia / 1e5) / 10, 81.8);
  assert.equal(relatorio.divergeDoTcesp, false);
});

test('usa o saldo do TCESP quando o balanço não mostra a dívida ativa', () => {
  const relatorio = relatorioDe('carapicuiba-sp');
  assert.equal(relatorio.temConta, false);
  assert.equal(relatorio.base, 1_532_419_992);
  assert.equal(relatorio.recuperacaoAnterior.fonte, 'tcesp');
  assert.match(paginaRelatorio(relatorio, moldura), /usa o saldo publicado pelo TCESP/);
});

test('avisa quando os recebimentos ou o estoque mudam muito de um ano para outro', () => {
  assert.equal(relatorioDe('caraguatatuba-sp').recebimentoAtipico, true);
  assert.equal(relatorioDe('franco-da-rocha-sp').variacaoGrande, true);
  assert.equal(relatorioDe('maua-sp').recebimentoAtipico, false);
});

test('só mostra o cenário da média quando o município está abaixo dela', () => {
  assert.equal(relatorioDe('praia-grande-sp').ateReferencia, null);
  assert.doesNotMatch(paginaRelatorio(relatorioDe('praia-grande-sp'), moldura), /teriam entrado mais/);
});

test('não compara com São Paulo um município de outro estado', () => {
  const relatorio = calcularRelatorio({ ...maua, uf: 'MG' });
  assert.equal(relatorio.referencia, null);
  const html = paginaRelatorio(relatorio, moldura) + paginaMunicipio(relatorio, moldura);
  assert.doesNotMatch(html, /undefined|NaN|null/);
  assert.doesNotMatch(html, /contra 3,6%/);
});

test('escreve valores em português', () => {
  const texto = (valor) => reais(valor).replaceAll('\u00a0', ' ');
  assert.equal(texto(4_514_117_025.75), 'R$ 4,51 bilhões');
  assert.equal(texto(1_585_721_984), 'R$ 1,59 bilhão');
  assert.equal(texto(999_990_000), 'R$ 1,00 bilhão');
  assert.equal(texto(54_681_408), 'R$ 54,7 milhões');
  assert.equal(texto(1_400_000), 'R$ 1,4 milhão');
  assert.equal(texto(78_658), 'R$ 79 mil');
});

test('gera página e relatório completos para todos os municípios', () => {
  assert.equal(new Set(municipios.map(({ slug }) => slug)).size, municipios.length);
  const lista = paginaLista(municipios, moldura);
  for (const municipio of municipios) {
    const relatorio = calcularRelatorio(municipio, tcesp[municipio.ibge]);
    assert.ok(relatorio.taxa > 0 && relatorio.taxa < 40, `${municipio.nome}: recuperação de ${relatorio.taxa}`);
    const pagina = paginaMunicipio(relatorio, moldura);
    const html = paginaRelatorio(relatorio, moldura);
    assert.match(lista, new RegExp(`href="/municipios/${municipio.slug}/"`));
    assert.match(pagina, new RegExp(`data-relatorio="/municipios/${municipio.slug}/relatorio/"`));
    assert.match(html, /<meta name="robots" content="noindex, follow" \/>/);
    assert.doesNotMatch(pagina, /noindex/);
    for (const texto of [pagina, html]) {
      assert.doesNotMatch(texto, /undefined|NaN|Infinity|\[object/, municipio.nome);
      // A CSP do site não aceita estilo nem script dentro da página.
      assert.doesNotMatch(texto, /\sstyle="|<style|<script(?![^>]*\ssrc=)|\son\w+="/, municipio.nome);
      assert.doesNotMatch(texto, /aria-current="page">(?:Diagnóstico|Academy)/);
    }
  }
});
