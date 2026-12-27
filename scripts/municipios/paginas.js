// Gera as páginas por município: lista, página com formulário e relatório.
import { decimal, percentual, reais } from './modelo.js';
import { EXERCICIO, urlDca, urlMsc } from './siconfi.js';

const siteUrl = 'https://quitta.org';
const ANTERIOR = EXERCICIO - 1;
export const caminhoLista = '/municipios/';
export const caminhoMunicipio = ({ slug }) => `${caminhoLista}${slug}/`;
export const caminhoRelatorio = (municipio) => `${caminhoMunicipio(municipio)}relatorio/`;

const cartilha = 'https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao';
const portalTcesp = 'https://transparencia.tce.sp.gov.br/';
const mcasp = 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1';

const escapar = (texto) => String(texto)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const dataBr = (iso) => iso.split('-').reverse().join('/');
const link = (href, texto) => `<a href="${escapar(href)}">${texto}</a>`;

// O cabeçalho e o rodapé vêm da página de diagnóstico já publicada em dist/, para que
// qualquer mudança de menu chegue também às páginas de município.
export function extrairMoldura(html) {
  const cabecalho = html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0];
  const rodape = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0];
  if (!cabecalho || !rodape) throw new Error('A página de diagnóstico não tem cabeçalho e rodapé reconhecíveis.');
  return { cabecalho: cabecalho.replace(/ aria-current="page"/g, ''), rodape };
}

function pagina({ moldura, titulo, descricao, caminho, chamada, script, conteudo, trilha, indexar }) {
  const url = `${siteUrl}${caminho}`;
  const cabecalho = moldura.cabecalho.replace(/(<a class="q-btn[^"]*q-btn-nav" href=")[^"]*(">)[^<]*/, `$1${chamada.href}$2${chamada.texto} `);
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#F4F7F4" />
    <title>${escapar(titulo)} | Quitta Gov</title>
    <meta name="description" content="${escapar(descricao)}" />
    ${indexar ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex, follow" />'}
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/assets/icon-180.png" />
    <link rel="stylesheet" href="/css/tokens.css" />
    <link rel="stylesheet" href="/css/components.css" />
    <link rel="stylesheet" href="/css/diagnostico.css" />
    <link rel="stylesheet" href="/css/municipios.css" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="Quitta Gov" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapar(titulo)}" />
    <meta property="og:description" content="${escapar(descricao)}" />
    <meta property="og:image" content="${siteUrl}/assets/og-quitta-gov.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="module" src="/js/main.js"></script>
    <script type="module" src="/js/${script}"></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Pular para o conteúdo</a>
    ${cabecalho}
    <main id="main" tabindex="-1">
      <div class="diagnostico-breadcrumb-band">
        <nav class="wrap diagnostico-breadcrumb" aria-label="Caminho da página">
          <ol>
            ${[['Quitta Gov', '/'], ...trilha].map(([nome, href]) => (href
    ? `<li><a href="${href}">${escapar(nome)}</a></li>`
    : `<li><span aria-current="page">${escapar(nome)}</span></li>`)).join('\n            ')}
          </ol>
        </nav>
      </div>
${conteudo}
    </main>
    ${moldura.rodape}
  </body>
</html>
`;
}

export function paginaLista(municipios, moldura) {
  return pagina({
    moldura,
    titulo: 'Dívida ativa por município',
    descricao: 'Encontre seu município e receba o relatório da dívida ativa: estoque, recebimentos e recuperação, com dados públicos do Tesouro Nacional e do TCESP.',
    caminho: caminhoLista,
    chamada: { href: '/diagnostico-divida-ativa-municipal/#solicitar', texto: 'Solicitar diagnóstico' },
    script: 'municipios-busca.js',
    trilha: [['Municípios', null]],
    indexar: true,
    conteudo: `      <section class="diagnostico-hero" aria-labelledby="municipios-titulo">
        <div class="wrap municipios-lista">
          <p class="q-eyebrow"><span aria-hidden="true"></span>Para equipes municipais</p>
          <h1 id="municipios-titulo">Dívida ativa por <em>município</em></h1>
          <p class="diagnostico-lead">
            Encontre sua prefeitura e receba um relatório com o estoque, os recebimentos e a
            recuperação da dívida ativa, montado com os dados que o próprio município declarou.
          </p>
          <div class="diagnostico-campo municipios-busca" id="busca" hidden>
            <label for="busca-municipio">Buscar município</label>
            <input id="busca-municipio" type="search" autocomplete="off" />
          </div>
          <p class="microcopy" id="busca-status" role="status"></p>
          <ul id="municipios" class="municipios-nomes">
            ${municipios.map((municipio) => `<li><a href="${caminhoMunicipio(municipio)}">${escapar(municipio.nome)} <span>${municipio.uf}</span></a></li>`).join('\n            ')}
          </ul>
          <p class="municipios-falta">
            Seu município ainda não está na lista?
            <a class="q-link" href="/diagnostico-divida-ativa-municipal/#solicitar">Peça o diagnóstico</a>
          </p>
        </div>
      </section>`,
  });
}

const AREAS = ['Fazenda ou Tributação', 'Procuradoria', 'Contabilidade', 'Controladoria', 'Gabinete', 'Outra área municipal'];

export function paginaMunicipio(relatorio, moldura) {
  const { municipio, abertura, fechamento, temConta } = relatorio;
  const nome = escapar(municipio.nome);
  const lugar = `${municipio.nome} (${municipio.uf})`;
  const assunto = encodeURIComponent(`Relatório da dívida ativa de ${municipio.nome}/${municipio.uf}`);
  return pagina({
    moldura,
    titulo: `Dívida ativa de ${lugar}`,
    descricao: `Receba o relatório da dívida ativa de ${lugar}: estoque, recebimentos de ${EXERCICIO}, recuperação e pontos a conferir, com dados públicos e fonte em cada número.`,
    caminho: caminhoMunicipio(municipio),
    chamada: { href: '#receber', texto: 'Receber relatório' },
    script: 'municipio.js',
    trilha: [['Municípios', caminhoLista], [municipio.nome, null]],
    indexar: true,
    conteudo: `      <section class="diagnostico-hero" aria-labelledby="municipio-titulo">
        <div class="wrap diagnostico-grid">
          <div class="diagnostico-intro">
            <p class="q-eyebrow"><span aria-hidden="true"></span>Dados públicos de ${EXERCICIO}</p>
            <h1 id="municipio-titulo">Dívida ativa de <em>${nome}</em></h1>
            <p class="diagnostico-lead">
              ${temConta
    ? `${nome} fechou ${EXERCICIO} com ${reais(fechamento.bruto)} em dívida ativa. No ano, entraram ${reais(relatorio.receita.dividaAtiva)}.`
    : `Em ${EXERCICIO}, ${nome} recebeu ${reais(relatorio.receita.dividaAtiva)} da dívida ativa.`}
              O relatório mostra o que esses números dizem sobre a cobrança.
            </p>
            <a class="q-link diagnostico-atalho" href="#receber">Receber o relatório <span aria-hidden="true">↓</span></a>
            <section class="diagnostico-escopo" aria-labelledby="escopo-titulo">
              <h2 id="escopo-titulo">O que vem no relatório</h2>
              <dl>
                <div>
                  <dt>Recuperação em ${ANTERIOR} e ${EXERCICIO}</dt>
                  <dd>${relatorio.referencia === null ? 'Quanto do saldo virou receita em cada ano.' : 'Quanto do saldo virou receita, ao lado do conjunto dos municípios paulistas.'}</dd>
                </div>
                <div>
                  <dt>De onde veio o dinheiro</dt>
                  <dd>Recebimentos por tributo e o peso de multas e juros.</dd>
                </div>
                <div>
                  <dt>O que conferir com a equipe</dt>
                  <dd>Pontos que os dados públicos levantam e só a carteira responde.</dd>
                </div>
              </dl>
            </section>
            <p class="source-note municipio-fonte">
              Fonte: Tesouro Nacional, Siconfi, dados declarados pelo município${abertura.liquido > 0 ? '' : ', e TCESP'}.
              Consulta em ${dataBr(municipio.consultadoEm)}.
            </p>
          </div>
          <section class="diagnostico-card" id="receber" aria-labelledby="receber-titulo">
            <h2 id="receber-titulo">Receber o relatório</h2>
            <p class="diagnostico-card-intro">Deixe seu contato e o relatório de ${nome} abre em seguida.</p>
            <form class="diagnostico-form" id="relatorio-form" method="post" data-municipio="${nome}" data-uf="${municipio.uf}" data-relatorio="${caminhoRelatorio(municipio)}" hidden>
              <div class="diagnostico-campo">
                <label for="nome">Nome</label>
                <input id="nome" name="nome" type="text" autocomplete="name" maxlength="100" pattern=".*\\S.*" required />
              </div>
              <div class="diagnostico-campo">
                <label for="area">Área</label>
                <select id="area" name="area" required>
                  <option value="">Selecione a área</option>
                  ${AREAS.map((area) => `<option>${area}</option>`).join('\n                  ')}
                </select>
              </div>
              <div class="diagnostico-campo">
                <label for="email">E-mail institucional</label>
                <input id="email" name="email" type="email" autocomplete="email" maxlength="254" required />
              </div>
              <div class="diagnostico-campo">
                <label for="telefone">Telefone <span class="microcopy">(opcional)</span></label>
                <input id="telefone" name="telefone" type="tel" autocomplete="tel" maxlength="30" />
              </div>
              <div class="municipio-isca" aria-hidden="true">
                <label for="site">Deixe este campo vazio</label>
                <input id="site" name="site" type="text" tabindex="-1" autocomplete="off" />
              </div>
              <button type="submit" class="q-btn q-btn-primary">Ver o relatório</button>
            </form>
            <p id="relatorio-status" class="microcopy diagnostico-status" role="status"></p>
            <div class="municipio-falha" id="relatorio-falha" hidden>
              <p>Seu contato não chegou até nós, mas o relatório está liberado.</p>
              <div class="diagnostico-acoes">
                <a class="q-btn q-btn-primary" href="${caminhoRelatorio(municipio)}">Abrir o relatório</a>
                <a class="q-btn diagnostico-btn-secundario" id="relatorio-email" href="mailto:angelo@quitta.ai?subject=${assunto}">Enviar por e-mail</a>
              </div>
            </div>
            <noscript>
              <p class="diagnostico-form">
                Escreva para <a href="mailto:angelo@quitta.ai?subject=${assunto}">angelo@quitta.ai</a>
                ou <a href="${caminhoRelatorio(municipio)}">abra o relatório</a>.
              </p>
            </noscript>
            <div class="diagnostico-contato">
              <p class="microcopy">
                A Quitta usa estes dados para enviar o relatório e conversar sobre a dívida ativa do
                município. Não informe dados de contribuintes. ${link('/privacidade/#relatorio-do-municipio', 'Privacidade')}
              </p>
            </div>
          </section>
        </div>
      </section>`,
  });
}

const barra = (parte, total, classe) => {
  const largura = Math.max(0, Math.min(100, (parte / total) * 100)).toFixed(2);
  return `<svg class="relatorio-barra ${classe}" width="100%" height="12" aria-hidden="true" focusable="false"><rect class="trilho" width="100%" height="12" rx="3" /><rect class="valor" width="${largura}%" height="12" rx="3" /></svg>`;
};

const linha = ({ nome, valor, tipo, fonte }) => `<div>
                <dt>${nome}</dt>
                <dd><strong>${valor}</strong><span><b>${tipo}</b> ${fonte}</span></dd>
              </div>`;

function comparacao(r) {
  const anos = [
    r.recuperacaoAnterior && [`${escapar(r.municipio.nome)}, ${ANTERIOR}`, r.recuperacaoAnterior.taxa, 'municipio'],
    [`${escapar(r.municipio.nome)}, ${EXERCICIO}`, r.taxa, 'municipio'],
    r.referencia !== null && [`Municípios paulistas, ${EXERCICIO}`, r.referencia, 'referencia'],
  ].filter(Boolean);
  const maximo = Math.max(...anos.map(([, valor]) => valor));
  return `<ul class="relatorio-barras">
              ${anos.map(([nome, valor, classe]) => `<li><span>${nome}</span><strong>${percentual(valor)}</strong>${barra(valor, maximo, classe)}</li>`).join('\n              ')}
            </ul>`;
}

const TRIBUTOS = {
  iptu: 'IPTU', iss: 'ISS', itbi: 'ITBI', taxas: 'Taxas', servicos: 'Serviços, como água e esgoto', outros: 'Multas e outros créditos',
};

function porTributo(receita) {
  const itens = Object.entries(receita.porTributo).filter(([, valor]) => valor > 0).sort((a, b) => b[1] - a[1]);
  return `<ul class="relatorio-barras">
              ${itens.map(([campo, valor]) => `<li><span>${TRIBUTOS[campo]}</span><strong>${reais(valor)}</strong>${barra(valor, itens[0][1], 'municipio')}</li>`).join('\n              ')}
            </ul>`;
}

function leitura(r) {
  const nome = escapar(r.municipio.nome);
  const pontos = [];
  if (r.referencia !== null) {
    const distancia = r.taxa - r.referencia;
    pontos.push(Math.abs(distancia) < 0.3
      ? `A recuperação de ${EXERCICIO} ficou em linha com a do conjunto dos municípios paulistas, de ${percentual(r.referencia)}.`
      : `A recuperação de ${EXERCICIO} ficou ${distancia > 0 ? 'acima' : 'abaixo'} da do conjunto dos municípios paulistas: ${percentual(r.taxa)} contra ${percentual(r.referencia)}.`);
  }
  if (r.recebimentoAtipico) {
    pontos.push(`Os recebimentos subiram muito em um ano, de ${reais(r.recebidoAnterior)} para ${reais(r.receita.dividaAtiva)}. Vale separar o que veio de programa de parcelamento, acordo grande ou reclassificação do que tende a se repetir.`);
  }
  if (r.temConta) {
    const estavel = Math.abs(r.variacaoEstoque) < 1;
    const direcao = r.variacaoEstoque >= 0 ? 'cresceu' : 'caiu';
    pontos.push(estavel ? `O estoque ficou estável em ${EXERCICIO}, em ${reais(r.fechamento.bruto)}.` : r.variacaoGrande
      ? `O estoque ${direcao} ${percentual(Math.abs(r.variacaoEstoque), 0)} em ${EXERCICIO}, de ${reais(r.abertura.bruto)} para ${reais(r.fechamento.bruto)}. Os dados públicos não explicam a mudança: a Contabilidade pode dizer quanto foi inscrição, atualização, baixa ou reclassificação.`
      : `O estoque ${direcao} ${percentual(Math.abs(r.variacaoEstoque))} em ${EXERCICIO}, de ${reais(r.abertura.bruto)} para ${reais(r.fechamento.bruto)}.`);
    pontos.push(r.fechamento.ajuste > 0
      ? `O balanço registra ${reais(r.fechamento.ajuste)} de ajuste para perdas, ${percentual(r.pesoDoAjuste, r.pesoDoAjuste < 1 ? 1 : 0)} do estoque.`
      : 'O balanço não mostra ajuste para perdas nos créditos de longo prazo. Vale conferir com a Contabilidade se ele está em outra conta ou se ainda falta estimar.');
  } else {
    pontos.push('O balanço enviado ao Tesouro não mostra saldo nas contas de dívida ativa. O valor aparece em “outros créditos a longo prazo”, e por isso este relatório usa o saldo publicado pelo TCESP. Vale rever a classificação com a Contabilidade.');
  }
  pontos.push(`O que entrou da dívida ativa equivale a ${percentual(r.pesoNaReceita)} da receita de impostos, taxas e contribuições de melhoria de ${EXERCICIO}.`);
  return pontos;
}

const PERGUNTAS = [
  ['Quanto do estoque ainda pode ser cobrado?', 'Os balanços não mostram a idade das inscrições nem o que está prescrito ou perto disso.'],
  ['A carteira está classificada por chance de recebimento?', 'Segundo o TCESP, 81% dos municípios paulistas não estimam a recuperabilidade dos créditos (cartilha, pp. 12 e 13).'],
  ['O responsável é conferido antes da inscrição?', 'Um cadastro errado na inscrição vira cobrança que não chega. O TCESP aponta que 63% não fazem essa conferência (cartilha, pp. 12 e 13).'],
  ['Protesto e negativação alcançam qual parte da carteira?', 'Entre os municípios paulistas, 74% usam protesto e 22% usam negativação (cartilha, pp. 12 e 13).'],
  ['Quantas execuções fiscais passaram antes por acordo e protesto?', 'A Resolução CNJ 547/2024 pede essas etapas antes de ajuizar.'],
];

export function paginaRelatorio(r, moldura) {
  const { municipio, abertura, fechamento, receita, tcesp } = r;
  const nome = escapar(municipio.nome);
  const lugar = `${municipio.nome} (${municipio.uf})`;
  const balanco = (ano) => `Tesouro, balanço de 31/12/${ano}`;
  const msc = (ano) => `Tesouro, receitas de ${ano}`;
  const linhas = [
    ...(r.temConta ? [
      { nome: `Estoque em 31/12/${ANTERIOR}`, valor: reais(abertura.bruto), tipo: 'Oficial', fonte: balanco(ANTERIOR) },
      { nome: `Estoque em 31/12/${EXERCICIO}`, valor: reais(fechamento.bruto), tipo: 'Oficial', fonte: balanco(EXERCICIO) },
      ...(fechamento.curtoPrazo ? [{ nome: 'Parte de curto prazo', valor: reais(fechamento.curtoPrazo), tipo: 'Oficial', fonte: balanco(EXERCICIO) }] : []),
      { nome: 'Parte tributária de longo prazo', valor: reais(fechamento.tributaria), tipo: 'Oficial', fonte: balanco(EXERCICIO) },
      { nome: 'Parte não tributária de longo prazo', valor: reais(fechamento.naoTributaria), tipo: 'Oficial', fonte: balanco(EXERCICIO) },
      { nome: 'Ajuste para perdas', valor: fechamento.ajuste ? reais(fechamento.ajuste) : 'Sem registro', tipo: 'Oficial', fonte: balanco(EXERCICIO) },
    ] : [
      { nome: `Saldo da dívida ativa em 31/12/${ANTERIOR}`, valor: reais(r.base), tipo: 'Oficial', fonte: 'TCESP, dívida ativa 2019 a 2024' },
    ]),
    { nome: `Recebido em ${EXERCICIO}`, valor: reais(receita.dividaAtiva), tipo: 'Oficial', fonte: msc(EXERCICIO) },
    ...(r.recebidoAnterior ? [{ nome: `Recebido em ${ANTERIOR}`, valor: reais(r.recebidoAnterior), tipo: 'Oficial', fonte: msc(ANTERIOR) }] : []),
    { nome: 'Multas e juros dentro do recebido', valor: reais(receita.encargos), tipo: 'Oficial', fonte: msc(EXERCICIO) },
    { nome: 'Receita própria de tributos', valor: reais(receita.tributariaPropria), tipo: 'Oficial', fonte: msc(EXERCICIO) },
    { nome: `Recuperação em ${EXERCICIO}`, valor: percentual(r.taxa, 2), tipo: 'Conta da Quitta', fonte: 'Recebido no ano sobre o saldo que abriu o ano, já descontado o ajuste para perdas' },
    ...(r.temConta && abertura.ajuste > 0 ? [{ nome: 'Recuperação sobre o estoque sem descontar o ajuste', valor: percentual(r.taxaBruta, 2), tipo: 'Conta da Quitta', fonte: 'Recebido no ano sobre o estoque que abriu o ano' }] : []),
    ...(r.anosDeReceita ? [{ nome: 'Estoque em anos de receita própria', valor: `${decimal(r.anosDeReceita)} ${r.anosDeReceita < 1.95 ? 'ano' : 'anos'}`, tipo: 'Conta da Quitta', fonte: 'Estoque sobre a receita própria de tributos do ano' }] : []),
  ];

  const conciliacao = [];
  const doTesouro = abertura.ajuste > 0 ? 'no Tesouro, já descontado o ajuste para perdas,' : 'no Tesouro';
  if (r.divergeDoTcesp) {
    conciliacao.push(`O saldo do fim de ${ANTERIOR} é ${reais(abertura.liquido)} ${doTesouro} e ${reais(tcesp.saldoFinal2024)} no TCESP. A diferença de ${percentual(Math.abs(r.diferencaTcesp), 0)} pode vir do recorte, porque o Tesouro soma autarquias e fundos, e merece uma conciliação.`);
  } else if (r.diferencaTcesp !== null) {
    conciliacao.push(`O saldo do fim de ${ANTERIOR} ${doTesouro} ${Math.abs(r.diferencaTcesp) < 0.05 ? 'é igual ao' : `difere ${percentual(Math.abs(r.diferencaTcesp))} do`} publicado pelo TCESP.`);
  }
  if (r.recuperacaoAnterior?.fonte === 'tcesp') {
    conciliacao.push(`A recuperação de ${ANTERIOR} usa o saldo e os recebimentos publicados pelo TCESP.`);
  }

  return pagina({
    moldura,
    titulo: `Relatório da dívida ativa de ${lugar}`,
    descricao: `Relatório de dados públicos da dívida ativa de ${lugar}, exercício de ${EXERCICIO}.`,
    caminho: caminhoRelatorio(municipio),
    chamada: { href: '/diagnostico-divida-ativa-municipal/#solicitar', texto: 'Conversar com a Quitta' },
    script: 'relatorio.js',
    trilha: [['Municípios', caminhoLista], [municipio.nome, caminhoMunicipio(municipio)], ['Relatório', null]],
    indexar: false,
    conteudo: `      <article class="relatorio">
        <header class="diagnostico-hero relatorio-topo">
          <div class="wrap">
            <p class="q-eyebrow"><span aria-hidden="true"></span>Relatório de dados públicos, exercício de ${EXERCICIO}</p>
            <h1>Dívida ativa de <em>${nome}</em></h1>
            <p class="diagnostico-lead">
              Em ${EXERCICIO}, ${nome} recebeu ${reais(receita.dividaAtiva)} da dívida ativa,
              ${percentual(r.taxa)} do saldo que abriu o ano${r.recuperacaoAnterior ? `. Em ${ANTERIOR}, foram ${percentual(r.recuperacaoAnterior.taxa)}` : ''}.
            </p>
            <p class="source-note">
              Dados declarados pelo próprio município ao Tesouro Nacional, consultados em ${dataBr(municipio.consultadoEm)}.
            </p>
            <button class="q-btn diagnostico-btn-secundario relatorio-imprimir" id="imprimir" type="button" hidden>Imprimir ou salvar em PDF</button>
          </div>
        </header>
        <div class="wrap relatorio-corpo">
          <section aria-labelledby="leitura">
            <h2 id="leitura">O que os números mostram</h2>
            <ul class="relatorio-lista">
              ${leitura(r).map((ponto) => `<li>${ponto}</li>`).join('\n              ')}
            </ul>
          </section>
          <section aria-labelledby="recuperacao">
            <h2 id="recuperacao">Quanto do saldo virou receita</h2>
            ${comparacao(r)}
            <p class="source-note">
              Recebido no ano dividido pelo saldo que abriu o ano${r.referencia === null ? '.' : `, a mesma conta que o TCESP usa. O conjunto dos municípios paulistas não inclui a capital, e o TCESP informa que ${EXERCICIO} ainda está em fiscalização (cartilha, p. 14).`}
            </p>
          </section>
          <section aria-labelledby="origem">
            <h2 id="origem">De onde veio o que foi recebido</h2>
            ${porTributo(receita)}
            <p class="source-note">Valores de ${EXERCICIO}, com multas e juros. Fonte: Tesouro Nacional, matriz de saldos contábeis de dezembro.</p>
          </section>
          <section aria-labelledby="cenario">
            <h2 id="cenario">Quanto vale melhorar a cobrança</h2>
            <p>
              Cada 1% do ${r.temConta ? `estoque de 31/12/${EXERCICIO}` : `saldo de 31/12/${ANTERIOR}`} equivale a <strong>${reais(r.umPorCento)}</strong>.${r.ateReferencia ? `
              Se ${nome} tivesse recuperado ${percentual(r.referencia)} em ${EXERCICIO}, como o conjunto dos municípios paulistas, teriam entrado mais <strong>${reais(r.ateReferencia)}</strong>.` : ''}
            </p>
            <p class="source-note">Estimativa da Quitta para dar ordem de grandeza. Não é previsão nem promessa: o resultado depende da idade, da qualidade e da situação jurídica de cada crédito.</p>
          </section>
          <section aria-labelledby="perguntas">
            <h2 id="perguntas">O que só a carteira responde</h2>
            <ol class="relatorio-perguntas">
              ${PERGUNTAS.map(([pergunta, motivo]) => `<li><strong>${pergunta}</strong> ${motivo}</li>`).join('\n              ')}
            </ol>
          </section>
          <section aria-labelledby="numeros">
            <h2 id="numeros">Todos os números e suas fontes</h2>
            <dl class="relatorio-numeros">
              ${linhas.map(linha).join('\n              ')}
            </dl>
            ${conciliacao.map((texto) => `<p class="source-note">${texto}</p>`).join('\n            ')}
          </section>
          <section class="relatorio-conversa" aria-labelledby="conversa">
            <h2 id="conversa">Próximo passo</h2>
            <p>Em uma conversa de 30 minutos, sem custo, a Quitta Gov passa por estes números com a equipe de ${nome} e ajuda a escolher a primeira melhoria. Não é preciso enviar dados de contribuintes.</p>
            <a class="q-btn q-btn-lime" href="mailto:angelo@quitta.ai?subject=${encodeURIComponent(`Conversa sobre a dívida ativa de ${municipio.nome}/${municipio.uf}`)}">Marcar a conversa por e-mail</a>
            <p class="source-note dark-note">angelo@quitta.ai</p>
          </section>
          <section class="relatorio-metodo" aria-labelledby="metodo">
            <h2 id="metodo">Fontes e método</h2>
            <ul>
              <li><strong>Estoque e ajuste para perdas:</strong> Declaração de Contas Anuais, Anexo I-AB, contas 1.1.2.5, 1.1.2.6, 1.2.1.1.1.04, 1.2.1.1.1.05 e 1.2.1.1.1.99. O ajuste cobre todos os créditos de longo prazo. Consultas: ${[ANTERIOR - 1, ANTERIOR, EXERCICIO].map((ano) => link(urlDca(municipio.ibge, ano), ano)).join(', ')}.</li>
              <li><strong>Recebimentos:</strong> Matriz de Saldos Contábeis de dezembro, receita realizada menos deduções, nas naturezas de receita terminadas em 3, 4, 7 e 8, que o ${link(mcasp, 'MCASP')} reserva à dívida ativa e a seus encargos. Consultas: ${[ANTERIOR, EXERCICIO].map((ano) => link(urlMsc(municipio.ibge, ano), ano)).join(', ')}.</li>
              ${municipio.uf === 'SP' ? `<li><strong>Comparação:</strong> TCESP, ${link(cartilha, 'cartilha sobre dívida ativa')}, 1ª edição, outubro de 2026, Quadro 3, p. 14, e arquivo Dívida Ativa 2019 a 2024 do ${link(portalTcesp, 'Portal da Transparência Municipal')}.</li>` : `<li><strong>Orientações:</strong> TCESP, ${link(cartilha, 'cartilha sobre dívida ativa')}, 1ª edição, outubro de 2026.</li>`}
              <li><strong>Limites:</strong> os dados são declarados pelo município e somam prefeitura, autarquias e fundos. Uma retificação posterior à consulta pode mudar os valores.</li>
            </ul>
            <p>Encontrou um número diferente do que a prefeitura conhece? ${link(`mailto:angelo@quitta.ai?subject=${encodeURIComponent(`Correção no relatório de ${municipio.nome}/${municipio.uf}`)}`, 'Avise a Quitta')} para corrigirmos.</p>
          </section>
        </div>
      </article>`,
  });
}
