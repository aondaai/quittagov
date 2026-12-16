const publicacaoTcesp =
  'https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao';
const cartilhaPdf =
  'https://www.tce.sp.gov.br/sites/default/files/publicacoes/Cartilha%20D%C3%ADvida%20Ativa.pdf';
const questionarioTcesp =
  'https://www.tce.sp.gov.br/legislacao/comunicado/questionario-diagnostico-gestao-e-cobranca-divida-ativa-municipal';
const mapaTcesp = 'https://www.tce.sp.gov.br/mapa-divida-ativa';

export const guiaCartilhaTcesp = {
  slug: 'cartilha-divida-ativa-tcesp',
  title: 'Cartilha de dívida ativa do TCESP para prefeituras',
  description:
    'Aplique a cartilha de dívida ativa do TCESP de 2026. Confira o PDF oficial, o questionário e o mapa, com um checklist de responsáveis e evidências.',
  category: 'Gestão municipal',
  readTime: 6,
  publishedOn: '2026-12-15',
  summary:
    'Para aplicar a cartilha de dívida ativa do TCESP, comece por uma carteira delimitada e concilie o estoque com a Contabilidade. Em seguida, valide a metodologia de recuperabilidade, documente o ajuste para perdas e organize as filas de cobrança. O checklist indica quem pode conduzir cada etapa, qual evidência guardar e onde consultar os materiais originais do Tribunal.',
  sections: [
    {
      id: 'cartilha-oficial',
      title: 'Onde consultar a cartilha e os dados do TCESP?',
      html: `
        <p>O Tribunal de Contas do Estado de São Paulo divulgou em <strong>8 de dezembro de 2026</strong> a cartilha <cite>Classificação de créditos da dívida ativa, gestão eficiente da cobrança e securitização</cite>, 1ª edição de outubro de 2026. O capítulo 17 traz um plano de implantação de referência em doze meses que cada município pode adaptar à própria estrutura.</p>
        <ul>
          <li><a href="${cartilhaPdf}">Abrir a cartilha oficial em PDF</a> ou consultar a <a href="${publicacaoTcesp}">página da publicação</a>.</li>
          <li><a href="${questionarioTcesp}">Consultar o questionário oficial de diagnóstico</a>, divulgado pelo Comunicado GP nº 07/2026. Use os quesitos para levantar evidências sobre estrutura, cobrança, recuperabilidade, contabilidade e sistemas.</li>
          <li><a href="${mapaTcesp}">Abrir o Mapa da Dívida Ativa</a>. Localize o município, anote o exercício e confira a definição do indicador antes de usar os dados públicos na comparação com os registros locais.</li>
        </ul>
      `,
    },
    {
      id: 'checklist-de-implantacao',
      title: 'Checklist de aplicação para a prefeitura',
      html: `
        <p>Defina uma data-base, uma carteira inicial, como IPTU, e a unidade encarregada do trabalho. Para cada item, registre situação, prazo e onde localizar a evidência. Os papéis abaixo são sugestões operacionais. As atribuições e aprovações seguem os atos do município.</p>
        <ol>
          <li><strong>Documentar o fluxo e as responsabilidades.</strong> Fazenda e Procuradoria identificam as unidades que instruem, autorizam e executam inscrição, cobrança, revisão e baixa. A Controladoria verifica a segregação. Guarde o fluxo com responsáveis e os atos que definem as competências.</li>
          <li><strong>Fechar o estoque na data-base.</strong> Fazenda e Contabilidade conciliam o cadastro com o razão. Separe saldo inicial, inscrições, atualizações, recebimentos, estornos e cancelamentos. Guarde os relatórios de origem, a memória de conciliação e as divergências com prazo de correção.</li>
          <li><strong>Conferir a aptidão dos créditos.</strong> Fazenda e Procuradoria verificam, conforme sua competência, dados da inscrição, exigibilidade, prazos, acordos, garantias e pendências. Guarde a lista de casos para análise, a natureza da pendência e o encaminhamento dado.</li>
          <li><strong>Classificar e revisar a carteira-piloto.</strong> A unidade de cobrança aplica os critérios documentados e pede apoio jurídico nos casos que o exigirem. Guarde a versão da matriz, a justificativa da classe por crédito ou grupo vinculado e uma amostra revisada. Comece pela <a href="/academy/classificacao-divida-ativa/">classificação por recuperabilidade</a>.</li>
          <li><strong>Estimar e documentar o ajuste para perdas.</strong> A unidade gestora e a Contabilidade consolidam saldos, histórico de recebimentos e premissas. Guarde a memória de cálculo, o registro contábil aplicável e a nota explicativa. Use o <a href="/academy/ajuste-perdas-divida-ativa/">guia de ajuste para perdas</a> para estruturar a estimativa.</li>
          <li><strong>Organizar as filas e acompanhar o resultado.</strong> Fazenda e Procuradoria registram as medidas cabíveis de acordo com a situação dos créditos. A Controladoria pode testar uma amostra dos atos e dos registros de sistema. Guarde a régua de cobrança, a evidência de cada medida, o painel de recebimentos e o registro das exceções. Veja como implantar a <a href="/academy/cobranca-seletiva-divida-ativa/">cobrança seletiva</a>.</li>
        </ol>
      `,
    },
    {
      id: 'orientacao-e-regras',
      title: 'Quais critérios a equipe precisa validar?',
      html: `
        <p>A cartilha tem caráter orientativo e preventivo. Use as classes A a D, os pesos e os percentuais ilustrativos como referências para estruturar a metodologia. Calibre os parâmetros com dados locais, registre o ato aplicável e mantenha a motivação de cada enquadramento. Operações como baixa e cancelamento seguem a competência e o procedimento previstos para cada hipótese.</p>
        <p>A Procuradoria confere as condições da legislação municipal, dos precedentes aplicáveis e do texto consolidado da Resolução CNJ nº 547/2024 ao desenhar as providências antes do ajuizamento. A Contabilidade segue o MCASP e os procedimentos de escrituração do ente. Se houver interesse em securitização, o capítulo 14 orienta o exame separado da base legal, da documentação dos créditos, dos fluxos e do estudo de economicidade.</p>
      `,
    },
    {
      id: 'exemplo-de-aplicacao',
      title: 'Exemplo de piloto com a carteira de IPTU',
      html: `
        <p>Considere um exemplo fictício. Na data-base de 30 de junho, o sistema tributário mostra R$ 1,24 milhão em dívida ativa de IPTU e o razão registra R$ 1,20 milhão. Fazenda e Contabilidade identificam R$ 25 mil em inscrições ainda pendentes de integração e R$ 15 mil em recebimentos que o razão já reconheceu e que ainda faltam no sistema tributário. A diferença inicial de R$ 40 mil fica explicada. A equipe registra as correções com seus comprovantes e confere o saldo de <strong>R$ 1,225 milhão</strong> em ambos os registros.</p>
        <p>Dos R$ 1,225 milhão conciliados, R$ 95 mil exigem revisão de cadastro ou de exigibilidade. A equipe abre uma fila de pendências com motivo, área responsável e data de revisão. Os R$ 1,13 milhão restantes seguem para avaliação pelos critérios da carteira-piloto. A Controladoria confere uma amostra das divergências resolvidas e do encaminhamento dos créditos. No fim do mês, o grupo registra o saldo analisado, as pendências abertas e as decisões que o piloto já permite tomar.</p>
      `,
    },
    {
      id: 'indicadores-para-acompanhar',
      title: 'Como acompanhar o avanço do plano?',
      html: `
        <p>Comece pela diferença de conciliação, pela proporção do saldo já classificado, pelo total de pendências e pelos recebimentos do período. Em cada indicador, registre o recorte e a base de cálculo. A razão de recebimentos sobre inscrições mais atualizações, apresentada no quadro 20 da cartilha, acompanha os fluxos do exercício. Para acompanhar um estoque inicial, delimite os pagamentos vinculados à carteira de abertura e declare o saldo de referência.</p>
        <p>Leve o painel à reunião entre Fazenda, Procuradoria, Contabilidade e Controladoria. Atribua responsável e prazo às pendências e guarde a versão da carteira e dos critérios usada em cada fechamento. Esse histórico permite comparar as decisões com os recebimentos observados.</p>
      `,
    },
  ],
  sources: [
    {
      label: 'TCESP · Página da cartilha de dívida ativa',
      url: publicacaoTcesp,
      note: 'Página oficial da cartilha, 1ª edição de outubro de 2026, divulgada em 8 de dezembro de 2026.',
    },
    {
      label: 'TCESP · Cartilha de dívida ativa em PDF',
      url: cartilhaPdf,
      note: '1ª edição de outubro de 2026, divulgada em 8 de dezembro de 2026. Capítulos 5 a 8, 14 e 15 a 17.',
    },
    {
      label: 'TCESP · Questionário de diagnóstico da gestão e cobrança',
      url: questionarioTcesp,
      note: 'Comunicado GP nº 07/2026 e quesitos do levantamento com as prefeituras.',
    },
    {
      label: 'TCESP · Mapa da Dívida Ativa',
      url: mapaTcesp,
      note: 'Painel público com séries e indicadores municipais.',
    },
    {
      label: 'CNJ · Resolução nº 547/2024',
      url: 'https://atos.cnj.jus.br/atos/detalhar/5455',
      note: 'Texto compilado com as providências prévias ao ajuizamento da execução fiscal.',
    },
    {
      label: 'Tesouro Nacional · Manual de Contabilidade Aplicada ao Setor Público',
      url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1',
      note: 'Parte III, seção 5.2.5. Ajuste para perdas da dívida ativa.',
    },
  ],
  related: ['classificacao-divida-ativa', 'ajuste-perdas-divida-ativa', 'cobranca-seletiva-divida-ativa'],
};
