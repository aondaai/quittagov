import { ajustePerdas } from './ajuste-perdas.js';
import { guiaCartilhaTcesp } from './cartilha-tcesp.js';
import { securitizacaoSalvador } from './securitizacao-salvador.js';

const cartilhaTcesp =
  'https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao';
const codigoTributario =
  'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';

export const articles = [
  securitizacaoSalvador,
  {
    slug: 'divida-ativa-municipal',
    title: 'Dívida ativa municipal: o que é, CDA e como gerir',
    description:
      'O que é dívida ativa municipal, o que é a CDA da prefeitura, quando ela é emitida e como conciliar o estoque inscrito com os recebimentos.',
    publishedOn: '2026-12-15',
    updatedOn: '2026-12-24',
    category: 'Fundamentos',
    readTime: 5,
    summary:
      'Dívida ativa municipal é o conjunto de créditos vencidos da Fazenda municipal, tributários ou não tributários, regularmente inscritos após a verificação de certeza, liquidez e exigibilidade. A prefeitura trata a inscrição, a cobrança e a contabilização como etapas distintas. Para gerir a carteira, ela precisa conciliar o saldo inscrito, identificar quais créditos estão aptos à cobrança e acompanhar os recebimentos.',
    sections: [
      {
        id: 'o-que-e-cda',
        title: 'O que é a CDA da prefeitura?',
        html: `
          <p><strong>CDA é a Certidão de Dívida Ativa, o documento que a prefeitura emite a partir da inscrição de um débito vencido e não pago.</strong> Ela identifica o devedor, a origem, o fundamento legal e o valor do crédito, e vale como título executivo extrajudicial (CPC, art. 784, IX). Com ela, o município pode levar o débito a protesto ou ajuizar a execução fiscal.</p>
          <p>Dívida ativa é o conjunto de créditos inscritos. A CDA é a certidão que comprova a inscrição. Pelo art. 204 do CTN, a dívida tributária regularmente inscrita tem presunção de certeza e liquidez, que o devedor pode afastar com prova inequívoca.</p>
          <p>Este guia é voltado às equipes da prefeitura. O contribuinte que quer consultar ou pagar um débito deve usar o canal da Fazenda ou da Procuradoria do próprio município.</p>
        `,
      },
      {
        id: 'natureza-dos-creditos',
        title: 'Qual é a diferença entre dívida ativa tributária e não tributária?',
        html: `
          <p>A dívida ativa tributária decorre de tributos, seus adicionais e multas tributárias. IPTU, ISS, ITBI e taxas municipais podem compor essa carteira. A não tributária abrange outros créditos públicos, como multas ambientais municipais, aluguéis de imóveis públicos e ressarcimentos devidos ao município.</p>
          <p>Registre a natureza e a origem na base de cada crédito. Essa informação ajuda a localizar o fundamento legal, conferir os prazos aplicáveis e comparar o desempenho da cobrança entre carteiras com características próximas.</p>
        `,
      },
      {
        id: 'inscricao-e-cda',
        title: 'Quando um débito passa a integrar a dívida ativa?',
        html: `
          <p>O vencimento abre a etapa de verificação para inscrição. A unidade competente confere a origem, o sujeito passivo, o valor e a possibilidade legal de exigir o pagamento. Para os créditos tributários, o art. 201 do CTN disciplina a inscrição em registro próprio após o prazo para pagamento. O art. 2º, § 3º, da Lei de Execução Fiscal define a inscrição como ato de controle administrativo da legalidade.</p>
          <ol>
            <li><strong>Órgão de origem.</strong> Encaminha os elementos que demonstram a constituição do crédito, o vencimento, o valor e a identificação do devedor.</li>
            <li><strong>Unidade de dívida ativa.</strong> Confere os requisitos do crédito, verifica pagamentos já processados e devolve inconsistências à origem para análise.</li>
            <li><strong>Autoridade competente.</strong> Efetua a inscrição quando os requisitos estiverem atendidos e registra os elementos exigidos para a emissão da Certidão de Dívida Ativa (CDA).</li>
          </ol>
          <p>A CDA é emitida com base no registro da inscrição e documenta os elementos do crédito. O art. 202 do CTN e o art. 2º, §§ 5º e 6º, da Lei de Execução Fiscal tratam de elementos como devedor, origem e natureza do crédito, referência legal, valor e data da inscrição. A CDA instrui o encaminhamento para protesto ou execução fiscal quando a medida for cabível.</p>
        `,
      },
      {
        id: 'controle-da-carteira',
        title: 'O que acompanhar na carteira municipal?',
        html: `
          <ul>
            <li><strong>Estoque por data-base.</strong> Apure o saldo por exercício, natureza e situação do crédito. Reconcilie os totais do sistema com os registros contábeis.</li>
            <li><strong>Movimentações.</strong> Separe novas inscrições, atualizações monetárias e encargos, pagamentos, estornos e cancelamentos. Vincule cada movimento ao crédito de origem.</li>
            <li><strong>Situação para cobrança.</strong> Identifique acordos vigentes, suspensões de exigibilidade, inconsistências cadastrais e casos pendentes de exame jurídico.</li>
            <li><strong>Recebimento.</strong> Defina o período e a carteira de referência. Para comparar safras de inscrição, observe pagamentos de créditos dessa mesma safra e divulgue o denominador.</li>
          </ul>
          <p>Fazenda, Procuradoria e Contabilidade podem compartilhar uma data-base e um relatório de divergências, com um responsável e um prazo definidos para cada correção. Preserve o histórico dos eventos com sigilo fiscal e acesso restrito, conforme as regras aplicáveis. A partir desse estoque conciliado, a equipe pode <a href="/academy/classificacao-divida-ativa/">classificar os créditos por recuperabilidade</a>.</p>
        `,
      },
      {
        id: 'exemplo-de-conciliacao',
        title: 'Exemplo de conciliação mensal da dívida ativa',
        html: `
          <p>Uma prefeitura abre abril com R$ 1 milhão inscritos. Durante o mês, registra R$ 120 mil em novas inscrições e R$ 30 mil em atualizações. Os pagamentos apropriados aos créditos somam R$ 50 mil. Outros R$ 10 mil saem do estoque por cancelamentos devidamente registrados. Nessas condições, o sistema deve fechar abril em <strong>R$ 1,09 milhão de saldo bruto</strong>.</p>
          <p>O caixa recebido nessa carteira foi de <strong>R$ 50 mil</strong>. A conciliação explica os outros movimentos do saldo e ajuda a identificar divergências entre os sistemas. Em seguida, a equipe pode separar o saldo por exigibilidade e aplicar a metodologia municipal de ajuste para perdas, para refletir a expectativa de recebimento no balanço.</p>
        `,
      },
    ],
    sources: [
      {
        label: 'Lei nº 4.320/1964',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm',
        note: 'Art. 39, §§ 1º e 2º. Inscrição e natureza dos créditos.',
      },
      {
        label: 'Código Tributário Nacional',
        url: codigoTributario,
        note: 'Art. 198 e arts. 201 a 204. Sigilo fiscal, inscrição e certidão.',
      },
      {
        label: 'Código de Processo Civil',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
        note: 'Art. 784, IX. Certidão de dívida ativa como título executivo extrajudicial.',
      },
      {
        label: 'Lei de Execução Fiscal',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/l6830.htm',
        note: 'Art. 2º, §§ 3º, 5º e 6º. Inscrição, termo e elementos da CDA.',
      },
      {
        label: 'Cartilha de dívida ativa do TCESP',
        url: cartilhaTcesp,
        note: 'Capítulos 1 e 8. Gestão da carteira e inscrição qualificada.',
      },
    ],
    related: ['classificacao-divida-ativa', 'cobranca-seletiva-divida-ativa', 'cartilha-divida-ativa-tcesp'],
  },
  {
    slug: 'classificacao-divida-ativa',
    publishedOn: '2026-12-15',
    title: 'Classificação da dívida ativa por recuperabilidade',
    description:
      'Veja como classificar a dívida ativa municipal em classes A a D, documentar as evidências e usar o histórico no cálculo do ajuste para perdas.',
    category: 'Recuperabilidade',
    readTime: 5,
    summary:
      'A classificação por recuperabilidade organiza os créditos inscritos conforme a perspectiva de recebimento. A prefeitura pode usar dados como pagamentos anteriores, acordos vigentes, garantias e idade da inscrição para formar grupos comparáveis. Em um modelo A a D, as classes orientam a análise da cobrança e podem subsidiar o ajuste para perdas, com critérios documentados e calibrados pela realidade local.',
    sections: [
      {
        id: 'classes-de-recuperabilidade',
        title: 'O que significam as classes A a D?',
        html: `
          <p>A cartilha do Tribunal de Contas do Estado de São Paulo apresenta uma escala de referência para municípios. As classes apontam um encaminhamento inicial. A prefeitura precisa validar critérios e faixas com dados próprios e observar os atos locais aplicáveis.</p>
          <ul>
            <li><strong>A, alta.</strong> Reúne créditos com sinais mais favoráveis, como histórico consistente de pagamento ou garantia válida. Pode indicar prioridade para a cobrança administrativa.</li>
            <li><strong>B, média.</strong> Abrange créditos com perspectiva de recebimento que podem depender de contato, correção cadastral ou acompanhamento do acordo.</li>
            <li><strong>C, difícil.</strong> Sinaliza recuperação incerta. Vale apurar as evidências e o custo da próxima medida antes de comprometer recursos.</li>
            <li><strong>D, irrecuperável na escala de referência.</strong> Concentra casos previstos nos critérios aplicados, com registro da motivação e revisão dos encaminhamentos cabíveis. A baixa exige fundamento e procedimento próprios.</li>
          </ul>
        `,
      },
      {
        id: 'roteiro-de-classificacao',
        title: 'Como montar uma classificação que possa ser revisada?',
        html: `
          <ol>
            <li><strong>Feche o estoque em uma data-base.</strong> Concilie o saldo por inscrição e mantenha o vínculo com pagamentos, acordos, garantias e eventos jurídicos.</li>
            <li><strong>Defina a unidade de análise.</strong> A equipe pode agrupar por devedor e segmento, mantendo os créditos identificáveis. Começar pelo IPTU facilita a comparação entre casos de uma mesma natureza.</li>
            <li><strong>Verifique a qualidade das evidências.</strong> Diferencie pagamento observado de histórico indisponível. Separe para revisão o crédito com situação jurídica pendente e encaminhe os casos urgentes à área competente.</li>
            <li><strong>Documente a regra aplicada.</strong> Guarde a versão dos critérios, a justificativa da classe, a data-base e o responsável. Preveja revisão quando houver pagamento relevante, quebra do acordo, alteração da garantia ou outro evento que mude a expectativa.</li>
            <li><strong>Compare a classe com o dinheiro recebido.</strong> Reconstitua carteiras em datas anteriores e compare os recebimentos posteriores de cada grupo. Use apenas os dados disponíveis na data da classificação para testar se a classe teria sido útil naquele momento.</li>
          </ol>
        `,
      },
      {
        id: 'ajuste-para-perdas',
        title: 'Como a classificação apoia o ajuste para perdas?',
        html: `
          <p>O ajuste para perdas reduz o valor contábil líquido da dívida ativa para representar a expectativa de recebimento. O Manual de Contabilidade Aplicada ao Setor Público (MCASP) prevê que o ente escolha uma metodologia adequada à sua carteira e divulgue a metodologia e as premissas em notas explicativas.</p>
          <p>Uma forma de estimar perdas é acompanhar grupos de créditos já inscritos em uma mesma data-base e medir quanto do saldo inicial foi recebido em um horizonte definido. Use critérios consistentes para a composição do saldo inicial e dos recebimentos. Desconte estornos, exclua os recebimentos de inscrições feitas depois da data-base e trate cancelamentos como movimento distinto de entrada de caixa. A classe de cobrança e o percentual contábil respondem a perguntas diferentes. A primeira orienta o trabalho na carteira. O segundo estima a parcela do ativo sujeita a perda.</p>
          <p>Veja como aplicar esse histórico à carteira atual e preparar a nota explicativa no <a href="/academy/ajuste-perdas-divida-ativa/">guia de ajuste para perdas da dívida ativa</a>.</p>
        `,
      },
      {
        id: 'exemplo-por-coorte',
        title: 'Exemplo de cálculo com uma carteira de IPTU',
        html: `
          <p>Em 1º de janeiro, um grupo de créditos de IPTU da classe B soma R$ 200 mil. Em 36 meses, os pagamentos atribuídos a esse saldo de abertura chegam a R$ 72 mil. Desses pagamentos, R$ 2 mil são estornados. Outros R$ 12 mil recebidos no período pertencem a inscrições feitas depois de 1º de janeiro e ficam fora da análise desse grupo.</p>
          <p>A recuperação líquida observada foi de <strong>R$ 70 mil, ou 35% do saldo inicial</strong>. A diferença de 65% corresponde à parcela que esse grupo deixou de recuperar no horizonte observado. Para subsidiar o ajuste, a Contabilidade verifica se o horizonte e os grupos históricos representam a carteira atual e se a política local trata adequadamente valores com recebimento esperado após o fim da observação.</p>
        `,
      },
    ],
    sources: [
      {
        label: 'Cartilha de dívida ativa do TCESP',
        url: cartilhaTcesp,
        note: 'Capítulos 5 a 7. Classes de risco, critérios e ajuste para perdas.',
      },
      {
        label: 'Manual de Contabilidade Aplicada ao Setor Público',
        url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1',
        note: '11ª edição, Parte III, seção 5.2.5. Ajuste para perdas da dívida ativa.',
      },
    ],
    related: ['ajuste-perdas-divida-ativa', 'cobranca-seletiva-divida-ativa', 'cartilha-divida-ativa-tcesp'],
  },
  {
    slug: 'cobranca-seletiva-divida-ativa',
    publishedOn: '2026-12-15',
    title: 'Cobrança seletiva da dívida ativa municipal',
    description:
      'Aprenda a priorizar créditos municipais, documentar medidas administrativas e organizar o encaminhamento para protesto ou execução fiscal.',
    category: 'Cobrança',
    readTime: 5,
    summary:
      'A cobrança seletiva da dívida ativa escolhe a medida conforme a exigibilidade, a chance de recebimento, a urgência jurídica e o custo da ação. Para organizar a carteira, a prefeitura verifica a situação de cada crédito, prioriza medidas administrativas cabíveis e documenta as condições para protesto ou execução fiscal quando essas vias forem aplicáveis.',
    sections: [
      {
        id: 'triagem-do-credito',
        title: 'Quais créditos a prefeitura deve analisar primeiro?',
        html: `
          <p>Faça uma triagem por situação do crédito antes de formar as filas de cobrança. Confirme o saldo, a identificação do devedor, os dados de contato e a evidência de pagamento ou parcelamento. Uma suspensão de exigibilidade, uma divergência de valor ou uma dúvida sobre o devedor pede análise específica. Um prazo prescricional próximo pede exame urgente da cronologia e dos atos que possam afetá-lo.</p>
          <p>Para os créditos aptos, combine a <a href="/academy/classificacao-divida-ativa/">classificação por recuperabilidade</a> com o valor, a qualidade cadastral e o custo da medida. Uma carteira com bons dados de contato pode seguir para comunicação e pagamento pelos canais oficiais. Uma carteira com muitas devoluções de correspondência pode exigir saneamento cadastral antes de nova tentativa.</p>
        `,
      },
      {
        id: 'medidas-administrativas',
        title: 'Como organizar a cobrança administrativa?',
        html: `
          <ol>
            <li><strong>Prepare a comunicação.</strong> Identifique a origem do débito, informe como conferir o saldo, indique o canal oficial de pagamento e explique como contestar uma divergência.</li>
            <li><strong>Registre o que foi feito.</strong> Guarde a data, o canal, o documento expedido e sua evidência de envio ou ciência, conforme o procedimento aplicável.</li>
            <li><strong>Ofereça as opções autorizadas.</strong> A equipe pode disponibilizar parcelamento ou avaliar transação quando houver base legal e o devedor estiver nas hipóteses previstas.</li>
            <li><strong>Acompanhe o desfecho por crédito.</strong> Concilie os pagamentos recebidos e registre acordos, devoluções e revisões. Isso permite medir o efeito da ação e preparar o próximo encaminhamento.</li>
          </ol>
        `,
      },
      {
        id: 'protesto-e-execucao-fiscal',
        title: 'O que conferir antes de ajuizar uma execução fiscal?',
        html: `
          <p>Os arts. 2º e 3º da Resolução CNJ nº 547/2024 preveem a tentativa prévia de conciliação ou a adoção de solução administrativa e, como regra, o protesto prévio da CDA. O art. 2º prevê que a notificação do executado para pagamento antes do ajuizamento configura solução administrativa. A dispensa do protesto exige motivação de eficiência administrativa e demonstração da inadequação da medida, nos termos aplicáveis. Nos embargos de declaração, o STF esclareceu que a tese do Tema 1.184 se aplica às execuções fiscais de baixo valor.</p>
          <p>No encaminhamento, disponibilize à Procuradoria a CDA, a memória de cálculo, a situação atual do crédito e a documentação das providências adotadas. A Procuradoria avalia a viabilidade da execução, os prazos, a legislação do ente e o interesse de agir. A régua de cobrança da prefeitura deve prever quem toma a decisão e onde a fundamentação fica registrada.</p>
        `,
      },
      {
        id: 'exemplo-de-triagem',
        title: 'Exemplo de triagem de uma carteira de IPTU',
        html: `
          <p>Uma prefeitura revisa 120 inscrições de IPTU antes de retomar a cobrança. Encontra 72 créditos exigíveis com cadastro confirmado, 30 com correspondência devolvida e 18 com divergência entre o saldo do acordo e o sistema. A Fazenda organiza três filas. Os 72 seguem para comunicação administrativa, os 30 vão para saneamento de endereço e os 18 voltam para conciliação.</p>
          <p>Em 60 dias, a primeira fila recebe R$ 18 mil líquidos. Com R$ 1,2 mil de custo administrativo atribuído a essa ação, o custo observado é de cerca de <strong>R$ 0,07 por real recebido</strong>. A equipe acompanha separadamente o estoque, os acordos formalizados e o caixa. Para comparar com outra medida, registra o mesmo horizonte e a mesma definição de custo. Para estimar o efeito da comunicação, pode comparar com créditos semelhantes de um período ou grupo de referência.</p>
        `,
      },
    ],
    sources: [
      {
        label: 'Tema 1.184 da repercussão geral do STF',
        url: 'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=6291425&numeroProcesso=1355208&classeProcesso=RE&numeroTema=1184',
        note: 'Tese firmada no RE 1.355.208 sobre interesse de agir e providências prévias à execução fiscal.',
      },
      {
        label: 'Resolução CNJ nº 547/2024',
        url: 'https://atos.cnj.jus.br/atos/detalhar/5455',
        note: 'Arts. 2º e 3º do texto compilado. Solução administrativa e protesto prévio.',
      },
      {
        label: 'Cartilha de dívida ativa do TCESP',
        url: cartilhaTcesp,
        note: 'Capítulos 8, 9, 11 e 12. Cobrança por classe, segmentação, negociação e execução.',
      },
    ],
    related: ['classificacao-divida-ativa', 'divida-ativa-municipal', 'cartilha-divida-ativa-tcesp'],
  },
  ajustePerdas,
  guiaCartilhaTcesp,
];
