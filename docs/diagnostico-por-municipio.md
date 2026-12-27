# Relatório da dívida ativa por município

Cada município tem uma página com formulário (`/municipios/maua-sp/`) e um relatório (`/municipios/maua-sp/relatorio/`). A página aparece nos buscadores. O relatório tem `noindex`, mas é público: quem tem o endereço abre. Todos os dados são públicos.

## Fontes

| Informação | Fonte | Ano | Cobertura | O que o relatório pode afirmar |
| --- | --- | --- | --- | --- |
| Estoque e ajuste para perdas | Tesouro Nacional, [API do Siconfi](https://apidatalake.tesouro.gov.br/docs/siconfi/), DCA, Anexo I-AB | 2023, 2024 e 2025 | Todo município que enviou a declaração. 60 de 60 nos incluídos | Saldo declarado em 31/12, sem idade nem situação jurídica dos créditos |
| Recebido e receita própria | Tesouro Nacional, API do Siconfi, MSC orçamentária de dezembro | 2024 e 2025 | Todo município que enviou a matriz. 60 de 60 | Valor que entrou no ano, por tributo, com multas e juros |
| Saldo e recebido, para conferência | TCESP, [Portal da Transparência Municipal](https://transparencia.tce.sp.gov.br/), arquivo Dívida Ativa 2019 a 2024 | 2024 | Municípios paulistas, exceto a capital | Conferência do ano anterior e base quando o balanço não separa a dívida ativa |
| Conjunto dos municípios paulistas | TCESP, [cartilha sobre dívida ativa](https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao), Quadro 3, p. 14 | 2023 a 2025 | São Paulo, sem a capital | Comparação de recuperação. 2025 ainda em fiscalização |

A natureza de receita termina em 3, 4, 7 ou 8 quando o valor é de dívida ativa ou de seus encargos (MCASP, Parte I, "Tipo").

## Contas

- **Estoque:** 1.1.2.5.1 + 1.1.2.6.1 + 1.2.1.1.1.04 + 1.2.1.1.1.05.
- **Recebido:** 6.2.1.2 menos 6.2.1.3, nas naturezas de dívida ativa.
- **Recuperação:** recebido no ano sobre o saldo que abriu o ano, descontado o ajuste para perdas (1.2.1.1.1.99). É a base que reproduz a conta do TCESP.
- **Cenário:** estimativa de ordem de grandeza, identificada assim na página.

## Conferência dos 60 municípios, em 27/12/2026

- O recebido de 2024 no Tesouro é igual ao do TCESP em 37 municípios, com diferença menor que 0,1%. Nos demais, quase sempre o Tesouro é maior, porque reúne prefeitura, autarquias e fundos.
- A receita própria de 2025 na matriz fecha com o Anexo I-C do balanço nos 60 municípios, com diferença máxima de 0,1%. O script de atualização repete essa conferência e recusa o município que passar de 1%.
- Carapicuíba não separa a dívida ativa no balanço enviado ao Tesouro. O relatório usa o saldo do TCESP e avisa.
- Os relatórios avisam quando o estoque muda 25% ou mais em um ano, quando os recebimentos dobram e quando Tesouro e TCESP diferem mais de 5%.

## Contato

O formulário envia nome, área, e-mail institucional e telefone opcional a dois destinos que a Quitta já usa em quitta.ai:

1. a API de leads de `app.quitta.ai`, que grava o contato. Ela descarta campos que não conhece, por isso a área segue junto do nome da prefeitura;
2. o FormSubmit, que avisa a equipe por e-mail e leva todos os campos.

A página confirma o envio quando pelo menos um destino confirma. Quando nenhum confirma, ela avisa, oferece o e-mail e libera o relatório.

## Para publicar

1. Atualizar a CSP no Render: `connect-src https://app.quitta.ai https://formsubmit.co`. O `render.yaml` já traz o valor novo, mas o serviço usa os cabeçalhos do painel.
2. Conferir se a API de leads aceita chamadas de `https://quitta.org` (CORS). Sem isso, só o e-mail chega.
3. Enviar um pedido de teste e confirmar o e-mail de ativação que o FormSubmit manda no primeiro envio de um domínio novo.
4. Enviar um segundo pedido de teste e conferir a gravação e o aviso.
5. Cadastrar `https://quitta.org/sitemap-municipios.xml` no Search Console e no Bing.
