export const ajustePerdas = {
  slug: 'ajuste-perdas-divida-ativa',
  title: 'Ajuste para perdas da dívida ativa municipal',
  description:
    'Aprenda a calcular o ajuste para perdas da dívida ativa segundo o MCASP. Veja a memória de cálculo por grupo e um exemplo de nota explicativa.',
  category: 'Contabilidade',
  readTime: 7,
  publishedOn: '2026-12-15',
  summary:
    'O ajuste para perdas reduz o valor contábil da dívida ativa para refletir a expectativa de recebimento. Uma prefeitura pode estimá-lo com base nos recebimentos líquidos de grupos históricos comparáveis e aplicar os percentuais de perda ao saldo atual. O MCASP prevê que cada ente escolha a metodologia adequada à sua carteira, revise o valor ao menos anualmente e divulgue o método e as premissas em notas explicativas.',
  sections: [
    {
      id: 'exigencias-do-mcasp',
      title: 'O que o MCASP exige no ajuste para perdas?',
      html: `
        <p>A 11ª edição do Manual de Contabilidade Aplicada ao Setor Público (MCASP), na Parte III, item 5.2.5, orienta o registro das perdas esperadas em conta redutora do ativo. A constituição ou o aumento do ajuste tem como contrapartida uma variação patrimonial diminutiva (VPD). A redução é registrada como reversão em variação patrimonial aumentativa (VPA).</p>
        <p>O órgão ou a entidade competente pela gestão da dívida ativa responde pelo cálculo e pelo registro. A prefeitura deve fundamentar a estimativa com evidências da própria carteira, considerando aspectos como natureza do crédito, idade e estágio da cobrança. As notas explicativas apresentam a metodologia e suas premissas. O registro da perda esperada preserva a inscrição e o histórico da cobrança. Cancelamentos e demais baixas seguem os procedimentos aplicáveis a cada situação. <a href="https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1">MCASP, 11ª edição, Parte III, item 5.2.5</a>.</p>
      `,
    },
    {
      id: 'dados-e-grupos',
      title: 'Quais dados entram na memória de cálculo?',
      html: `
        <ol>
          <li><strong>Concilie o saldo bruto.</strong> Fixe uma data-base e ligue cada saldo à inscrição. Compare o sistema da dívida ativa ao razão contábil e explique as diferenças. Separe inscrições, atualizações, pagamentos, estornos e cancelamentos na movimentação.</li>
          <li><strong>Forme grupos comparáveis.</strong> Separe créditos tributários e não tributários e avalie segmentações por tributo, idade da inscrição, parcelamento, garantia ou estágio da cobrança. Defina a situação de cada inscrição com os dados disponíveis na data-base, tanto no saldo atual quanto no histórico.</li>
          <li><strong>Escolha a janela de observação.</strong> Acompanhe grupos com período completo de recebimentos. Justifique o horizonte com a maturação da carteira e o prazo dos acordos. Considere os fluxos esperados depois da janela quando forem relevantes.</li>
          <li><strong>Vincule os recebimentos ao saldo acompanhado.</strong> Desconte os estornos dos pagamentos do próprio grupo. Mantenha separados os recebimentos de inscrições posteriores, os valores que excedem a base comparável por encargos posteriores e as baixas sem entrada de caixa.</li>
        </ol>
        <p>Guarde as extrações, os critérios de inclusão, a unidade de medida, a data de corte e a localização das fontes de cada total. Quando os dados históricos forem incompletos, registre a lacuna, fundamente as premissas adotadas e programe sua revisão com os dados que forem chegando. <a href="/academy/classificacao-divida-ativa/">Como classificar créditos por recuperabilidade</a>.</p>
      `,
    },
    {
      id: 'calculo-por-grupo',
      title: 'Como calcular o ajuste para perdas por grupo?',
      html: `
        <p>Neste método, a taxa histórica de recuperação é o total de recebimentos líquidos do grupo dividido pelo saldo bruto inicial observado. A taxa de perda esperada é o complemento da recuperação. Multiplique a taxa de perda pelo saldo bruto atual do grupo e some os ajustes.</p>
        <ol>
          <li><strong>Recebimentos líquidos</strong> = pagamentos vinculados ao saldo inicial − estornos vinculados.</li>
          <li><strong>Taxa histórica de recuperação</strong> = recebimentos líquidos ÷ saldo bruto histórico.</li>
          <li><strong>Ajuste para perdas</strong> = saldo bruto atual × (1 − taxa de recuperação estimada).</li>
          <li><strong>Saldo contábil líquido</strong> = saldo bruto atual − ajuste para perdas.</li>
        </ol>
        <p>Ao reunir várias safras, calcule a taxa pela soma dos recebimentos líquidos dividida pela soma dos saldos iniciais, de modo que cada safra pese proporcionalmente ao seu saldo. Compare a população histórica com a atual. Mudanças relevantes na composição, na exigibilidade ou nos procedimentos de cobrança podem justificar uma revisão da premissa histórica. Registre o efeito da revisão na memória.</p>
      `,
    },
    {
      id: 'exemplo-memoria-calculo',
      title: 'Exemplo de memória de cálculo com dados fictícios',
      html: `
        <p>Uma prefeitura estima as perdas de uma carteira tributária em 31 de dezembro de 2025. Os valores são fictícios. Para o histórico, ela usa três safras de inscrições de 2018 a 2020. Cada crédito entra uma vez, no primeiro fechamento anual em que aparece no estoque. Os recebimentos são acompanhados pelos cinco anos seguintes a cada fechamento. Para simplificar, a prefeitura considera os grupos históricos representativos da carteira atual e os fluxos depois da janela imateriais neste exemplo.</p>
        <ul>
          <li><strong>IPTU com parcelamento em dia.</strong> O saldo inicial somado das três safras é R$ 200 mil. Pagamentos de R$ 130 mil menos estornos de R$ 10 mil resultam em recebimentos líquidos de R$ 120 mil. A recuperação foi de 60% (R$ 120 mil ÷ R$ 200 mil). Sobre o saldo atual de R$ 250 mil, a perda estimada de 40% gera ajuste de <strong>R$ 100 mil</strong> e saldo líquido de R$ 150 mil.</li>
          <li><strong>ISS em cobrança administrativa sem acordo.</strong> O saldo inicial somado é R$ 300 mil. Pagamentos de R$ 75 mil menos estornos de R$ 15 mil resultam em recebimentos líquidos de R$ 60 mil. A recuperação foi de 20% (R$ 60 mil ÷ R$ 300 mil). Sobre o saldo atual de R$ 400 mil, a perda estimada de 80% gera ajuste de <strong>R$ 320 mil</strong> e saldo líquido de R$ 80 mil.</li>
        </ul>
        <p>O total fecha em <strong>R$ 650 mil de saldo bruto, R$ 420 mil de ajuste e R$ 230 mil de saldo líquido</strong>. Se o saldo da conta redutora antes da revisão era de R$ 390 mil, a diferença de R$ 30 mil aumenta a conta redutora em contrapartida a VPD. A Contabilidade confere a alocação do ajuste entre circulante e não circulante conforme a classificação dos créditos a que ele se refere. <a href="https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao">Cartilha do TCESP, capítulo 7</a>.</p>
      `,
    },
    {
      id: 'nota-explicativa-e-revisao',
      title: 'Como divulgar o ajuste e revisar as premissas?',
      html: `
        <p>Na nota explicativa, informe a data-base, a composição do saldo, o método, as fontes, os percentuais e as principais limitações. Evidencie o saldo bruto, a conta redutora, o saldo líquido e a movimentação do ajuste no exercício. Use agregados na divulgação e mantenha a memória de cálculo detalhada com acesso compatível com o sigilo fiscal.</p>
        <p><strong>Trecho ilustrativo de nota explicativa.</strong> Em 31 de dezembro de 2025, a dívida ativa tributária totalizou R$ 650 mil. O ajuste para perdas foi de R$ 420 mil e o saldo líquido foi de R$ 230 mil. O cálculo usou o complemento das taxas de recuperação líquida de grupos comparáveis das safras de 2018 a 2020, observadas por cinco anos. Foram aplicadas taxas de perda de 40% ao IPTU com parcelamento em dia e de 80% ao ISS em cobrança administrativa sem acordo. A revisão de encerramento aumentou o ajuste em R$ 30 mil. A estimativa usa as condições de cobrança desses grupos históricos e considera imateriais os recebimentos após o horizonte observado.</p>
        <p>Revise o ajuste ao menos anualmente. Na revisão, compare o previsto com o efetivamente recebido em grupos equivalentes, investigue diferenças e registre mudanças de premissa ou de composição. Reconcilie o saldo inicial da conta redutora, as constituições, as reversões e o saldo final. Identifique a versão da memória de cálculo e as áreas responsáveis pela elaboração e pela validação. <a href="https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1">MCASP, Parte III, item 5.2.5</a>.</p>
      `,
    },
  ],
  sources: [
    {
      label: 'Manual de Contabilidade Aplicada ao Setor Público (MCASP)',
      url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1',
      note: '11ª edição, Parte III, itens 5.2.3 a 5.2.5. Reclassificação, baixa, mensuração, registro e revisão do ajuste.',
    },
    {
      label: 'Cartilha de dívida ativa do Tribunal de Contas do Estado de São Paulo',
      url: 'https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao',
      note: 'Capítulo 7. Roteiro de cálculo, registro e divulgação do ajuste para perdas.',
    },
    {
      label: 'Código Tributário Nacional',
      url: 'https://www2.camara.leg.br/legin/fed/lei/1960-1969/lei-5172-25-outubro-1966-358971-normaatualizada-pl.html',
      note: 'Art. 198. Sigilo das informações fiscais, observadas as exceções legais.',
    },
  ],
  related: ['classificacao-divida-ativa', 'cartilha-divida-ativa-tcesp'],
};
