const cartilhaPdf =
  'https://www.tce.sp.gov.br/sites/default/files/publicacoes/Cartilha%20D%C3%ADvida%20Ativa.pdf';
const leiComplementar208 = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp208.htm';
const artigoFazendaSalvador =
  'https://www.poder360.com.br/opiniao/securitizacao-da-divida-cria-receita-extra-para-estados-e-municipios/';
const noticiaCorreio =
  'https://www.correio24horas.com.br/salvador/salvador-conclui-operacao-inedita-de-cessao-de-direitos-creditorios-e-garante-r-339-milhoes-1226';
const noticiaMetro1 =
  'https://www.metro1.com.br/noticias/politica/192869,bruno-reis-autoriza-uso-de-dividas-tributarias-em-operacao-para-captar-recursos-com-investidores-entenda';
const noticiaTcemg = 'https://www.tce.mg.gov.br/noticia/Detalhe/1111624521';

export const securitizacaoSalvador = {
  slug: 'securitizacao-divida-ativa-salvador',
  title: 'Securitização da dívida ativa: o que Salvador ensina',
  description:
    'Salvador anunciou R$ 339 milhões com a securitização da dívida ativa. Entenda a operação, o que a lei exige e o que sua prefeitura precisa preparar antes.',
  category: 'Securitização',
  readTime: 6,
  publishedOn: '2026-12-24',
  summary:
    'Salvador anunciou a entrada imediata de R$ 339 milhões com a securitização de sua dívida ativa. O caso mostra que créditos em atraso podem virar recursos para previdência e investimento. Mostra também que o valor vem do histórico de recuperação, e que o tamanho do estoque diz pouco sobre ele. Antes de pensar no mercado, a prefeitura precisa de cadastro confiável, carteira classificada e cobrança em funcionamento.',
  sections: [
    {
      id: 'o-que-salvador-anunciou',
      title: 'O que Salvador anunciou?',
      html: `
        <p>Em 21 de dezembro de 2026, a Prefeitura de Salvador encerrou, com o BTG Pactual, a etapa em que os investidores manifestam interesse nos títulos e apresentam suas condições. A <a href="${noticiaCorreio}">prefeitura anunciou</a> R$ 339 milhões de entrada imediata e prevê outros R$ 411 milhões em cinco anos. O total de R$ 750 milhões é uma projeção. No mesmo anúncio, o prefeito falou em superar R$ 500 milhões ao longo da operação.</p>
        <p>O município cedeu direitos de recebimento à Companhia de Securitização de Salvador (Salsec), empresa vinculada à Secretaria da Fazenda. A companhia emite debêntures, e os pagamentos dos contribuintes remuneram quem comprou os títulos. O contribuinte continua devendo nas mesmas condições, e a cobrança permanece com a Fazenda e a Procuradoria.</p>
      `,
    },
    {
      id: 'primeira-prefeitura',
      title: 'Salvador foi mesmo a primeira prefeitura?',
      html: `
        <p>A prefeitura apresenta a operação como a primeira securitização de dívida ativa feita por um município brasileiro. Há um antecedente importante. Em abril de 2014, a PBH Ativos, empresa ligada à Prefeitura de Belo Horizonte, emitiu <a href="${noticiaTcemg}">R$ 230 milhões em debêntures</a> com lastro em créditos cedidos pelo município. Em 2020, o Tribunal de Contas de Minas Gerais mandou reter, por medida cautelar, os pagamentos aos investidores.</p>
        <p>O que mudou foi a regra. A <a href="${leiComplementar208}">Lei Complementar nº 208/2024</a> incluiu o art. 39-A na Lei nº 4.320/1964 e passou a tratar a cessão feita nos seus termos como venda definitiva de patrimônio, fora do conceito de operação de crédito. Salvador é um dos primeiros testes dessa regra. Recife e o governo do Piauí estruturam operações parecidas.</p>
      `,
    },
    {
      id: 'estoque-e-valor',
      title: 'Por que R$ 19,57 bilhões viraram R$ 339 milhões?',
      html: `
        <p>Em <a href="${artigoFazendaSalvador}">artigo de novembro</a>, assinado como secretária de Fazenda de Salvador, Giovanna Victer informa que o estoque bruto da dívida ativa era de R$ 19,57 bilhões no fim de 2025, e a recuperação anual raramente passou de 1%. A entrada anunciada equivale a cerca de <strong>1,7% desse estoque</strong>. A conta serve para dar ordem de grandeza. O preço da carteira cedida depende dos créditos selecionados e da estrutura dos títulos.</p>
        <p>O investidor paga pelo que espera receber. Por isso, Victer escreve que o valor de uma carteira depende do modelo escolhido e do histórico de recuperação, e que a securitização “não é solução mágica”. Ela recomenda que o gestor responda a quatro perguntas antes de decidir.</p>
        <ul>
          <li>O volume justifica os custos de uma emissão?</li>
          <li>O estoque foi depurado de créditos prescritos e incobráveis?</li>
          <li>O cadastro identifica o devedor?</li>
          <li>Existe uma série histórica confiável de recuperação?</li>
        </ul>
      `,
    },
    {
      id: 'o-que-a-lei-exige',
      title: 'O que a lei exige de uma prefeitura?',
      html: `
        <ul>
          <li><strong>Lei municipal específica.</strong> A Câmara autoriza a cessão, e o prefeito ou autoridade delegada aprova a operação.</li>
          <li><strong>Créditos reconhecidos.</strong> A cessão alcança créditos já constituídos e reconhecidos pelo devedor, inclusive por parcelamento. A cartilha do Tribunal de Contas do Estado de São Paulo (TCESP) considera controverso incluir IPTU lançado de ofício que nunca foi parcelado e recomenda cautela.</li>
          <li><strong>Venda definitiva.</strong> O município fica livre de responsabilidade perante quem comprou os direitos. Uma cláusula de recompra ou de garantia de rendimento tira da operação a proteção da lei.</li>
          <li><strong>Cobrança pública.</strong> A Fazenda pública mantém a cobrança judicial e extrajudicial.</li>
          <li><strong>Destino do dinheiro.</strong> Pelo menos 50% vai para despesas com previdência social, e o restante para investimentos. O recurso não cobre o custeio do dia a dia.</li>
          <li><strong>Calendário.</strong> A operação precisa ocorrer até 90 dias antes do fim do mandato, salvo se o pagamento integral ficar para depois dessa data.</li>
        </ul>
        <p>A divisão do risco também merece leitura atenta. Em Salvador, o <a href="${noticiaMetro1}">decreto de 14 de dezembro</a> autorizou o município a comprar debêntures subordinadas, que recebem depois das demais, com parte do preço da cessão. Para municípios paulistas, a cartilha pede parecer jurídico robusto quando o ente retém cotas subordinadas.</p>
      `,
    },
    {
      id: 'o-que-preparar-antes',
      title: 'O que preparar antes de pensar em securitizar?',
      html: `
        <p>Para o TCESP, a securitização é consequência de uma boa gestão da carteira. A cartilha chama a carteira saneada e classificada de “pré-requisito absoluto” e traz dezessete perguntas para o gestor. Uma resposta negativa já é motivo para adiar. O trabalho pode seguir esta ordem.</p>
        <ol>
          <li><strong>Sanear o cadastro e conciliar o estoque.</strong> Valide CPF, CNPJ e endereço e feche o saldo do sistema com a Contabilidade. Comece pelo <a href="/academy/divida-ativa-municipal/">guia de dívida ativa municipal</a>.</li>
          <li><strong>Classificar os créditos por recuperabilidade.</strong> Aplique critérios documentados a toda a carteira. Veja como montar a <a href="/academy/classificacao-divida-ativa/">classificação da dívida ativa</a>.</li>
          <li><strong>Registrar o ajuste para perdas.</strong> O balanço passa a mostrar quanto o município espera receber. O <a href="/academy/ajuste-perdas-divida-ativa/">guia de ajuste para perdas</a> detalha o cálculo.</li>
          <li><strong>Cobrar com método.</strong> Lembretes, acordos e protesto geram receita agora e formam o histórico que falta. Organize a <a href="/academy/cobranca-seletiva-divida-ativa/">cobrança seletiva</a>.</li>
          <li><strong>Medir a recuperação por safra.</strong> Acompanhe, por pelo menos cinco anos, quanto cada grupo de créditos devolveu ao caixa. Sem esses dados, o investidor desconta a incerteza do preço.</li>
        </ol>
        <p>Esse trabalho vale por si. Mesmo que decida não securitizar, a prefeitura fica com dados confiáveis e uma cobrança mais organizada.</p>
      `,
    },
    {
      id: 'exemplo-de-comparacao',
      title: 'Exemplo de conta para um município menor',
      html: `
        <p>Considere um exemplo fictício. Uma prefeitura tem R$ 80 milhões inscritos em dívida ativa. Depois do saneamento, R$ 24 milhões estão em parcelamentos ou confissões de dívida e podem entrar na análise. O histórico mostra que esse grupo recupera 35% em cinco anos, ou R$ 8,4 milhões.</p>
        <p>Com recebimentos iguais a cada ano e taxa de desconto de 15% ao ano, esse fluxo vale hoje cerca de <strong>R$ 5,6 milhões</strong>, antes dos custos de estruturação. Se uma cobrança melhor elevar a recuperação para 45%, o valor presente sobe para cerca de <strong>R$ 7,2 milhões</strong>, antes do custo dessa cobrança. É essa a comparação que o estudo de viabilidade precisa mostrar: ceder agora, ou cobrar melhor e decidir depois com dados mais sólidos.</p>
      `,
    },
    {
      id: 'por-onde-comecar',
      title: 'Por onde sua prefeitura pode começar?',
      html: `
        <p>Escolha uma carteira, como a de parcelamentos de IPTU, e tente responder às quatro perguntas do artigo de Giovanna Victer. As respostas que faltarem formam o plano de trabalho. A Quitta Gov apoia essa etapa com saneamento, classificação e análise do histórico de recebimentos. Conheça a <a href="/#securitizacao">preparação para securitização</a> ou peça um <a href="/diagnostico-divida-ativa-municipal/">diagnóstico preliminar</a>.</p>
        <p>Este texto usa informações públicas consultadas em 23 de dezembro de 2026 e tem caráter informativo. A decisão de ceder créditos depende de estudo próprio, análise jurídica e autorização legal de cada município.</p>
      `,
    },
  ],
  sources: [
    {
      label: 'Lei Complementar nº 208/2024',
      url: leiComplementar208,
      note: 'Art. 39-A da Lei nº 4.320/1964. Condições da cessão e destinação dos recursos.',
    },
    {
      label: 'TCESP · Cartilha de dívida ativa em PDF',
      url: cartilhaPdf,
      note: 'Capítulo 14, pp. 64 a 77. Requisitos legais, elegibilidade, etapas, riscos e lista de verificação.',
    },
    {
      label: 'Poder360 · Artigo de Giovanna Victer',
      url: artigoFazendaSalvador,
      note: '25 de novembro de 2026. Estoque, recuperação anual e cuidados antes da decisão.',
    },
    {
      label: 'Correio · Anúncio da operação de Salvador',
      url: noticiaCorreio,
      note: '22 de dezembro de 2026. Valores anunciados e declarações da prefeitura.',
    },
    {
      label: 'Metro 1 · Decreto que autorizou a cessão',
      url: noticiaMetro1,
      note: '15 de dezembro de 2026. Cessão definitiva e debêntures subordinadas.',
    },
    {
      label: 'TCE-MG · Debêntures da PBH Ativos',
      url: noticiaTcemg,
      note: '18 de junho de 2020. Emissão de 2014 e medida cautelar do Tribunal.',
    },
  ],
  related: ['classificacao-divida-ativa', 'cobranca-seletiva-divida-ativa', 'cartilha-divida-ativa-tcesp'],
};
