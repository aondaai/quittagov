# Quitta Gov

Site da Quitta Gov, uma solução da Quitta AI Ltda para a gestão e a recuperação de créditos públicos, do lembrete à dívida ativa. Atende prefeituras, autarquias e conselhos profissionais. O site é estático, em HTML, CSS e JavaScript, com conteúdo essencial disponível sem JavaScript. Os cálculos acontecem no navegador.

## Desenvolvimento local

Requer Python 3 e Node.js 22 ou posterior. O projeto não tem dependências de execução.

```sh
npm run dev
npm test
npm run build
```

A prévia local usa a porta `4173`. O comando `npm run dev` gera `dist/` e serve a versão de publicação. Rode `npm run build` depois de editar um arquivo para atualizar a prévia. [Prévia local](http://127.0.0.1:4173/)

## Academy

`academy/content.js` reúne os guias publicados. O build gera a página de entrada, uma URL por guia e as entradas correspondentes do sitemap. Ao adicionar um guia, use um slug estável, uma resposta inicial, um exemplo próprio, fontes primárias e links para as leituras relacionadas. [Prévia da Academy](http://127.0.0.1:4173/academy/)

## Referências e ativos

- TCESP, *Classificação de créditos da dívida ativa, gestão eficiente da cobrança e securitização*, 1ª edição de outubro de 2026, divulgada em 8 de dezembro de 2026. Use essa mesma frase sempre que o site citar a data. As páginas 13–15 fundamentam os indicadores e as páginas 36–37 fundamentam as classes e os ajustes iniciais. A matriz de entregáveis está na seção correspondente da home. [Publicação oficial](https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao)
- Identidade visual The Settled Ledger, com referência em `aondaai/quittawebpage-`, `main`, SHA `93087beb05316ee12daf87c61c65ddc4487a098e`. O símbolo e os ícones foram obtidos da página pública e correspondem ao SHA de referência. A landing implementa os estilos a partir dos tokens do handoff. [Site da Quitta](https://quitta.ai/)
- Gloock, Outfit e Geist Mono são servidas localmente em WOFF2, com as respectivas licenças SIL Open Font License em `assets/fonts/`. A imagem de compartilhamento tem 1200 × 630 px e usa a própria identidade da página.

## Conversão e privacidade

O CTA municipal leva a `/diagnostico-divida-ativa-municipal/` e o de autarquias e conselhos a `/autarquias/#contato`. As duas páginas preparam no navegador um e-mail para o endereço publicado pela Quitta, com `js/mensagem.js`, e cada campo enviado tem um atributo `data-label`. O gestor pode abrir a mensagem no aplicativo de e-mail ou copiar o texto para o webmail. O aplicativo do gestor realiza o envio. As informações preenchidas e os valores dos simuladores ficam no navegador até uma ação explícita do gestor. [Diagnóstico municipal](https://quitta.org/diagnostico-divida-ativa-municipal/) · [Contato público da Quitta](https://quitta.ai/contato/)

## Prévia e publicação no Render

O **Static Site** usa a branch `main` de `aondaai/quittagov`, com build `npm run build` e diretório de publicação `dist`. A variável de build `SKIP_INSTALL_DEPS=true` pula a instalação automática porque o projeto não tem dependências. O `render.yaml` registra esses campos e os cabeçalhos. O arquivo também pode ser usado como Blueprint se for preciso replicar o serviço em outro workspace. [Referência de Blueprints](https://render.com/docs/blueprint-spec)

1. Use o domínio principal para conferir a navegação, a página 404, o botão de diagnóstico e os cabeçalhos. O endereço `onrender.com` está desativado para que a home pública tenha um único endereço. Se o JSON-LD da home mudar, atualize o hash da CSP no Render e no `render.yaml`. O `npm test` avisa quando o hash do `render.yaml` não corresponde ao JSON-LD. [Quitta Gov](https://quitta.org/)
2. Em **Settings → Custom Domains**, `quitta.org` é o domínio principal e `www.quitta.org` redireciona para ele. [Domínios personalizados no Render](https://render.com/docs/custom-domains)
3. A home, a página de diagnóstico e as páginas da Academy permitem indexação. A página de autarquias também. O sitemap lista suas URLs canônicas com barra final. Privacidade e 404 têm `noindex`. [Sitemap](https://quitta.org/sitemap.xml)
4. Após a publicação, confira se o sitemap atualizado e as URLs novas respondem com HTTP 200. Na propriedade de prefixo `https://quitta.org/`, confira o sitemap e use a Inspeção de URL para solicitar a indexação das páginas novas ou atualizadas. Mantenha as metatags de verificação do Google e do Bing na home. [Google Search Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fquitta.org%2F) · [Bing Webmaster Tools](https://www.bing.com/webmasters/)
5. Acompanhe indexação, impressões, cliques e consultas com filtro de página `/academy/`. Confira a inclusão do site nos recursos generativos da Busca nas configurações da propriedade e acompanhe o relatório de desempenho de IA generativa quando estiver disponível. [Controle de recursos generativos](https://support.google.com/webmasters/answer/16908024?hl=pt-BR) · [Relatório de desempenho de IA](https://support.google.com/webmasters/answer/16984139?hl=pt-BR)
6. Para avisar os buscadores participantes de alterações, mantenha o arquivo público da chave IndexNow na raiz e envie as URLs canônicas adicionadas, atualizadas ou removidas em um `POST` para `https://api.indexnow.org/indexnow`, com `host`, `key` e `urlList`. Confira a publicação antes do envio. [Chave pública](https://quitta.org/d839b8d48b581e602f741499eae64435.txt) · [Documentação do IndexNow](https://www.indexnow.org/documentation)
