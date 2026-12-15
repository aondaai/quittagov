# Quitta Gov

Landing page institucional para a assessoria em dívida ativa municipal, voltada a equipes de Fazenda, Procuradoria e Controladoria. O site é estático, em HTML, CSS e JavaScript, com conteúdo essencial disponível sem JavaScript. Os cálculos acontecem no navegador.

## Desenvolvimento local

Requer Python 3 e Node.js 22 ou posterior. O projeto não tem dependências de execução.

```sh
npm run dev
npm test
npm run build
```

A prévia local usa a porta `4173`. O comando `npm run dev` gera `dist/` e serve a versão de publicação. Rode `npm run build` depois de editar um arquivo para atualizar a prévia. [Prévia local](http://127.0.0.1:4173/)

## Academy

O conteúdo de `/academy/` está em `academy/content.js`. O build gera a página de entrada, uma URL por guia e o sitemap a partir da mesma lista. Ao adicionar um guia, use um slug estável, uma resposta inicial, um exemplo próprio, fontes primárias e links para as leituras relacionadas. [Prévia da Academy](http://127.0.0.1:4173/academy/)

## Referências e ativos

- TCESP, *Classificação de créditos da dívida ativa, gestão eficiente da cobrança e securitização*, 1ª ed., outubro de 2026. As páginas 13–15 fundamentam os indicadores e as páginas 36–37 fundamentam as classes e os ajustes iniciais. A matriz de entregáveis está na seção correspondente da home. [Publicação oficial](https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao)
- Identidade visual The Settled Ledger, com referência em `aondaai/quittawebpage-`, `main`, SHA `93087beb05316ee12daf87c61c65ddc4487a098e`. O símbolo e os ícones foram obtidos da página pública e correspondem ao SHA de referência. A landing implementa os estilos a partir dos tokens do handoff. [Site da Quitta](https://quitta.ai/)
- Gloock, Outfit e Geist Mono são servidas localmente em WOFF2, com as respectivas licenças SIL Open Font License em `assets/fonts/`. A imagem de compartilhamento tem 1200 × 630 px e usa a própria identidade da página.

## Conversão e privacidade

O CTA leva ao formulário institucional da Quitta. A página orienta os gestores a enviar somente dados institucionais e identifica o destino externo. A aplicação funciona sem endpoint, credenciais, variáveis de aplicação ou analytics. Os valores dos simuladores ficam no navegador. Para ativar captação própria, confirme o destino e o responsável pelo tratamento, revise o aviso e integre a validação, a proteção antispam e a confirmação real do recebimento. [Formulário institucional da Quitta](https://quitta.ai/contato/)

## Prévia e publicação no Render

O **Static Site** usa a branch `main` de `aondaai/quittagov`, com build `npm run build` e diretório de publicação `dist`. A variável de build `SKIP_INSTALL_DEPS=true` pula a instalação automática porque o projeto não tem dependências. O `render.yaml` registra esses campos e os cabeçalhos. O arquivo também pode ser usado como Blueprint se for preciso replicar o serviço em outro workspace. [Referência de Blueprints](https://render.com/docs/blueprint-spec)

1. Use o domínio principal para conferir a navegação, a página 404, o botão de diagnóstico e os cabeçalhos. O endereço `onrender.com` está desativado para que a home pública tenha um único endereço. Se o JSON-LD da home mudar, atualize o hash da CSP no Render e no `render.yaml`. [Quitta Gov](https://quitta.org/)
2. Em **Settings → Custom Domains**, `quitta.org` é o domínio principal e `www.quitta.org` redireciona para ele. [Domínios personalizados no Render](https://render.com/docs/custom-domains)
3. A home e as páginas da Academy permitem indexação. O sitemap lista suas URLs canônicas com barra final. Privacidade e 404 mantêm `noindex`. [Sitemap](https://quitta.org/sitemap.xml)
4. Após a publicação, confira se o sitemap atualizado e as URLs novas respondem com HTTP 200. Na propriedade de domínio `quitta.org`, confira o sitemap e use a Inspeção de URL para testar a Academy e solicitar a indexação dos guias. Se a propriedade estiver inacessível, peça acesso a um proprietário ou verifique o domínio por DNS. [Google Search Console](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Aquitta.org) · [Verificação de propriedade](https://support.google.com/webmasters/answer/9008080?hl=pt-BR)
5. Acompanhe indexação, impressões, cliques e consultas com filtro de página `/academy/`. Confira a inclusão do site nos recursos generativos da Busca nas configurações da propriedade e acompanhe o relatório de desempenho de IA generativa quando estiver disponível. [Controle de recursos generativos](https://support.google.com/webmasters/answer/16908024?hl=pt-BR) · [Relatório de desempenho de IA](https://support.google.com/webmasters/answer/16984139?hl=pt-BR)
