// Lê a API pública do Siconfi (Tesouro Nacional) e extrai os números da dívida ativa.
// Estoque: DCA, Anexo I-AB (balanço patrimonial). Recebido: MSC orçamentária de dezembro.

// Dois exercícios de recebimentos exigem três balanços: o saldo que abre cada ano é o
// do fim do ano anterior.
export const EXERCICIO = 2025;
export const ANOS_ESTOQUE = [EXERCICIO - 2, EXERCICIO - 1, EXERCICIO];
export const ANOS_RECEITA = [EXERCICIO - 1, EXERCICIO];

const API = 'https://apidatalake.tesouro.gov.br/ords/siconfi/tt';

export const urlDca = (ibge, exercicio) =>
  `${API}/dca?an_exercicio=${exercicio}&no_anexo=DCA-Anexo%20I-AB&id_ente=${ibge}`;

export const urlMsc = (ibge, exercicio, offset = 0) =>
  `${API}/msc_orcamentaria?id_ente=${ibge}&an_referencia=${exercicio}&me_referencia=12&co_tipo_matriz=MSCC&classe_conta=6&id_tv=ending_balance`
  + (offset ? `&offset=${offset}` : '');

export const urlDcaReceitas = (ibge, exercicio) =>
  `${API}/dca?an_exercicio=${exercicio}&no_anexo=DCA-Anexo%20I-C&id_ente=${ibge}`;

// Contas do PCASP, sempre no quinto nível 1 (consolidação), que exclui operações
// entre órgãos do próprio município.
const CONTAS = {
  curtoPrazo: ['1.1.2.5.1.00.00', '1.1.2.6.1.00.00'],
  tributaria: ['1.2.1.1.1.04.00'],
  naoTributaria: ['1.2.1.1.1.05.00'],
  ajuste: ['1.2.1.1.1.99.00'],
  outrosCreditos: ['1.2.1.1.1.97.00'],
};

const centavos = (valor) => Math.round(valor * 100) / 100;

export function extrairEstoque(items) {
  if (!items?.length) return null;
  const saldo = new Map(items.map((item) => [item.cod_conta.replace(/^P/, ''), item.valor]));
  const soma = (contas) => centavos(contas.reduce((total, conta) => total + (saldo.get(conta) ?? 0), 0));
  const estoque = Object.fromEntries(Object.entries(CONTAS).map(([nome, contas]) => [nome, soma(contas)]));
  estoque.ajuste = Math.abs(estoque.ajuste);
  return estoque;
}

// O último dígito da natureza de receita é o tipo: 3 é dívida ativa, 4 são multas e
// juros da dívida ativa, 7 só as multas e 8 só os juros (MCASP, Parte I, "Tipo").
const TIPOS_DIVIDA_ATIVA = '3478';
const TRIBUTOS = [
  ['iptu', /^[17]11250/],
  ['itbi', /^[17]11253/],
  ['iss', /^[17]11451/],
  ['taxas', /^[17]12/],
  ['servicos', /^[17]6/],
];

export function extrairReceita(items) {
  if (!items?.length) return null;
  const receita = {
    principal: 0, encargos: 0, tributariaPropria: 0,
    porTributo: { iptu: 0, iss: 0, itbi: 0, taxas: 0, servicos: 0, outros: 0 },
  };
  for (const item of items) {
    const natureza = item.natureza_receita;
    // 6.2.1.2 é a receita realizada e 6.2.1.3 são as deduções (restituições, descontos).
    if (!natureza || !/^621[23]/.test(item.conta_contabil)) continue;
    const valor = item.natureza_conta === 'C' ? item.valor : -item.valor;
    if (natureza.startsWith('11')) receita.tributariaPropria += valor;
    const tipo = natureza.at(-1);
    if (!TIPOS_DIVIDA_ATIVA.includes(tipo)) continue;
    receita[tipo === '3' ? 'principal' : 'encargos'] += valor;
    const tributo = TRIBUTOS.find(([, regra]) => regra.test(natureza))?.[0] ?? 'outros';
    receita.porTributo[tributo] += valor;
  }

  for (const campo of ['principal', 'encargos', 'tributariaPropria']) receita[campo] = centavos(receita[campo]);
  for (const campo of Object.keys(receita.porTributo)) receita.porTributo[campo] = centavos(receita.porTributo[campo]);
  receita.dividaAtiva = centavos(receita.principal + receita.encargos);
  return receita;
}

// A MSC vem em páginas e cada município ordena as linhas do seu jeito. Se faltar alguma
// linha de receita, a arrecadação de tributos não fecha com o Anexo I-C do balanço.
export function conferirReceita(receita, itemsDca) {
  const valor = (coluna) => itemsDca
    .filter((item) => item.cod_conta === 'RO1.1.0.0.00.0.0' && coluna.test(item.coluna))
    .reduce((total, item) => total + item.valor, 0);
  const noBalanco = valor(/^Receitas Brutas/) - valor(/^Ded|^Outras Ded/);
  const diferenca = Math.abs(receita.tributariaPropria / noBalanco - 1);
  if (!(diferenca < 0.01)) {
    throw new Error(`A receita de tributos da MSC difere ${(diferenca * 100).toFixed(1)}% da declarada no balanço.`);
  }
}

export function nomeEUf(instituicao) {
  const partes = instituicao.match(/^Prefeitura Municipal (?:de |do |da |dos |das |d['’])?(.+) - ([A-Z]{2})$/i);
  if (!partes) throw new Error(`Instituição fora do padrão: ${instituicao}`);
  return { nome: partes[1].trim(), uf: partes[2] };
}

export const criarSlug = (nome, uf) =>
  `${nome}-${uf}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// dca e msc são objetos por exercício, com as respostas da API.
export function montarMunicipio({ ibge, dca, msc, consultadoEm }) {
  const falta = [
    ...ANOS_ESTOQUE.filter((ano) => !dca[ano]?.items?.length).map((ano) => `balanço de ${ano}`),
    ...ANOS_RECEITA.filter((ano) => !msc[ano]?.items?.length).map((ano) => `matriz de dezembro de ${ano}`),
  ];
  if (falta.length) throw new Error(`${ibge}: o Siconfi ainda não tem ${falta.join(' nem ')}.`);

  const { nome, uf } = nomeEUf(dca[EXERCICIO].items[0].instituicao);
  return {
    ibge: Number(ibge),
    nome,
    uf,
    slug: criarSlug(nome, uf),
    consultadoEm,
    estoque: Object.fromEntries(ANOS_ESTOQUE.map((ano) => [ano, extrairEstoque(dca[ano].items)])),
    receita: Object.fromEntries(ANOS_RECEITA.map((ano) => [ano, extrairReceita(msc[ano].items)])),
  };
}
