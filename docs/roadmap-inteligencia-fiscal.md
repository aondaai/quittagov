# Quitta Gov: roadmap de inteligência de receitas municipais

**Status:** proposta de produto. A v0 de recuperabilidade de IPTU foi exercitada com dados sintéticos. Não há validação de desempenho em prefeitura, homologação do TCESP nem lançamento de código aberto neste repositório.

## 1. Quitta Open Rating: núcleo aberto proposto

Publicar uma implementação de referência utilizável: metodologia, esquema de dados, motor reproduzível, memória de cálculo, exemplos exclusivamente sintéticos, testes e guia de adaptação municipal. Considerar Apache-2.0, após revisão de titularidade, dependências e licença. O núcleo não inclui dados de contribuintes, credenciais, bases licenciadas nem conectores proprietários.

A referência paulista informa a matriz explicável e os controles; a metodologia do DF informa o desenho da validação preditiva. Pesos, faixas e efeitos locais dependem de definição pelo município. Separar quatro saídas: qualidade dos dados, classe de recuperabilidade, previsão de caixa (somente após validação local) e prioridade operacional. Pontos não equivalem a probabilidade; adesão a parcelamento, dinheiro recebido e quitação são eventos distintos. Rating baixo não extingue o crédito.

## 2. Quitta Data + Recovery: do cadastro ao caso acionável

1. Reconciliar identidade, inscrição, saldo e situação jurídica de cada crédito. Indicar conflitos, lacunas e dados vencidos.
2. Enriquecer seletivamente, apenas com fontes e finalidades admitidas. Guardar origem, data, confiança, correspondência e restrições. Um contato encontrado não é contato confirmado; vínculo com imóvel, sócio ou empresa não estabelece garantia nem responsabilidade.
3. Preparar a próxima providência para revisão municipal: correção cadastral, conciliação, comunicação, análise de impedimento ou encaminhamento. Distinguir comunicação informativa de notificação com efeito jurídico.
4. Registrar aprovação, envio pelo fluxo autorizado, retorno, contestação e conciliação. Fechar ou suspender a fila se houver pagamento, erro de identificação ou bloqueio aplicável.

**Entrega e métricas:** base conciliada, casos com evidência e ação sugerida, cobertura cadastral, pendências resolvidas, tempo de análise e recebimentos efetivamente conciliados. Implantação, conectores, operação, suporte e monitoramento são ofertas comerciais distintas do núcleo aberto.

## 3. Quitta Inteligência Fiscal: triagem de divergências

Frente separada da dívida já inscrita. Começar por cruzamentos documentais autorizados (por exemplo, NFS-e × PGDAS-D quando aplicável), conciliando período, estabelecimento, cancelamentos, retificações, retenções e local de incidência. Acrescentar hipóteses econômicas setoriais só depois de medir os falsos positivos.

**Exemplo sintético:** em hotelaria, quartos operacionais × dias de operação × faixa de ocupação × diária realizada estima uma faixa de receita comparável. Divergência pede conferência de sazonalidade, quartos indisponíveis, diária efetiva, operador/CNPJ, natureza da receita e competência. Emprego ou disponibilidade em portais de reserva podem ser indícios contextuais, não prova de ocupação, sonegação ou imposto devido.

**Entrega:** dossiê com fatos, fontes, período, regra acionada, memória de cálculo, lacunas, hipóteses alternativas e resultado da revisão. Medir confirmação, falsos positivos, tempo de investigação e regularizações efetivas, não apenas volume de alertas. Nenhuma autuação, lançamento, cobrança ou sanção automática.

## Uso por parceiros e fronteiras de acesso

Um motor, duas interfaces: portal de assessoria com municípios segregados e API para ERPs. A prefeitura controla a política, os acessos, as aprovações e as decisões. O desenho de implantação da malha fiscal deve manter os dados protegidos sob controle municipal, sem pressupor acesso da Quitta ou do intermediário. Isolar ambientes e permissões; evitar dados protegidos em logs, suporte, telemetria e exportações. Validar juridicamente o objeto, acesso e contratação antes de usar bases reais. Para apoio externo, medir os produtos entregues, sem remuneração como percentual da arrecadação.

## Sequência de implantação sugerida

- **Primeiro:** piloto de IPTU com importação, conciliação, classificação explicável e relatório de controle interno. Em paralelo, preparar o pacote de referência para revisão antes de publicar o código.
- **Depois:** enriquecer apenas lacunas que mudem a próxima ação; testar uma segunda atualização e a repetibilidade em outro município antes de investir em integrações amplas.
- **Separadamente:** testar a malha fiscal documental em ambiente municipal autorizado, com revisão humana e métrica de precisão. Modelos setoriais, como hotelaria, são uma etapa posterior.

## Referências

- [Cartilha do TCESP: classificação, cobrança e securitização](https://www.tce.sp.gov.br/sites/default/files/publicacoes/Cartilha%20D%C3%ADvida%20Ativa.pdf), especialmente classificação, contratação de apoio e governança.
- [Metodologia oficial do Rating da Dívida Ativa do DF](https://static.fazenda.df.gov.br/arquivos/servico-1388/frm_Metodologia_classificacao_rating_CDA_09_09_2025.pdf).
