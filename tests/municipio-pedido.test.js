import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { API_LEADS, AVISO_EMAIL, enviarPedido, montarPedido } from '../js/municipio.js';

const campos = new Map([
  ['nome', ' Ana Souza '], ['area', 'Procuradoria'], ['email', 'ana@exemplo.sp.gov.br'], ['telefone', ''],
]);
const pedido = montarPedido(campos, { municipio: 'Mauá', uf: 'SP', pagina: '/municipios/maua-sp/' });
const resposta = (corpo, ok = true) => ({ ok, json: async () => corpo });

function rede({ leads, aviso }) {
  const chamadas = [];
  const buscar = async (url, opcoes) => {
    chamadas.push([url, opcoes]);
    const resultado = url === API_LEADS ? leads : aviso;
    if (resultado instanceof Error) throw resultado;
    return resultado;
  };
  return { buscar, chamadas };
}

test('leva a área junto da prefeitura, porque a API só guarda os campos conhecidos', () => {
  assert.deepEqual(pedido, {
    nome: 'Ana Souza',
    empresa: 'Prefeitura de Mauá/SP (Procuradoria)',
    email: 'ana@exemplo.sp.gov.br',
    telefone: '',
    tipo: 'diagnostico',
    origem: 'quitta.org',
    pagina: '/municipios/maua-sp/',
  });
});

test('envia aos dois destinos e aceita quando os dois confirmam', async () => {
  const { buscar, chamadas } = rede({ leads: resposta({}), aviso: resposta({ success: 'true' }) });
  assert.equal(await enviarPedido(pedido, { buscar }), true);
  assert.deepEqual(chamadas.map(([url]) => url), [API_LEADS, AVISO_EMAIL]);
  assert.deepEqual(JSON.parse(chamadas[0][1].body), pedido);
  assert.equal(chamadas[1][1].body.get('_subject'), 'Relatório por município: Prefeitura de Mauá/SP (Procuradoria)');
});

test('aceita quando só um dos destinos confirma', async () => {
  const soAviso = rede({ leads: new TypeError('CORS'), aviso: resposta({ success: true }) });
  assert.equal(await enviarPedido(pedido, soAviso), true);
  const soLeads = rede({ leads: resposta({}), aviso: resposta({ success: 'false' }) });
  assert.equal(await enviarPedido(pedido, soLeads), true);
});

test('não confirma um envio que nenhum destino recebeu', async () => {
  const semAtivacao = rede({ leads: resposta({}, false), aviso: resposta({ success: 'false' }) });
  assert.equal(await enviarPedido(pedido, semAtivacao), false);
  const semRede = rede({ leads: new TypeError('rede'), aviso: new TypeError('rede') });
  assert.equal(await enviarPedido(pedido, semRede), false);
});

test('desiste de esperar um destino que não responde', async () => {
  const buscar = () => new Promise(() => {});
  assert.equal(await enviarPedido(pedido, { buscar, limite: 20 }), false);
});

test('a CSP libera os dois destinos do formulário e nenhum outro', async () => {
  const render = await readFile(new URL('../render.yaml', import.meta.url), 'utf8');
  const origens = [API_LEADS, AVISO_EMAIL].map((url) => new URL(url).origin).join(' ');
  assert.ok(render.includes(`connect-src ${origens};`));
});
