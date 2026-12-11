# Quitta Gov

Landing page institucional para a assessoria em dívida ativa municipal, voltada a equipes de Fazenda, Procuradoria e Controladoria. O site é estático, em HTML, CSS e JavaScript, com conteúdo essencial disponível sem JavaScript. Os cálculos acontecem no navegador.

## Desenvolvimento local

Requer Python 3 e Node.js 22 ou posterior. O projeto não tem dependências de execução.

```sh
npm run dev
npm test
npm run build
```

A prévia local usa a porta `4173`. O build recria `dist/` com os arquivos públicos listados em `scripts/build.js`, incluindo a página `/404.html` e as licenças das fontes. Para servir a versão de publicação localmente, use `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. [Prévia local](http://127.0.0.1:4173/)

## Referências e ativos

- TCESP, *Classificação de créditos da dívida ativa, gestão eficiente da cobrança e securitização*, 1ª ed., outubro de 2026. As páginas 13–15 fundamentam os indicadores e as páginas 36–37 fundamentam as classes e os ajustes iniciais. A matriz de entregáveis está na seção correspondente da home. [Publicação oficial](https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao)
- Identidade visual The Settled Ledger, com referência em `aondaai/quittawebpage-`, `main`, SHA `93087beb05316ee12daf87c61c65ddc4487a098e`. O símbolo e os ícones foram obtidos da página pública e correspondem ao SHA de referência. A landing implementa os estilos a partir dos tokens do handoff. [Site da Quitta](https://quitta.ai/)
- Gloock, Outfit e Geist Mono são servidas localmente em WOFF2, com as respectivas licenças SIL Open Font License em `assets/fonts/`. A imagem de compartilhamento tem 1200 × 630 px e usa a própria identidade da página.

## Conversão e privacidade

O CTA leva ao formulário institucional da Quitta. A página orienta os gestores a enviar somente dados institucionais e identifica o destino externo. A aplicação funciona sem endpoint, credenciais, variáveis de aplicação ou analytics. Os valores dos simuladores ficam no navegador. Para ativar captação própria, confirme o destino e o responsável pelo tratamento, revise o aviso e integre a validação, a proteção antispam e a confirmação real do recebimento. [Formulário institucional da Quitta](https://quitta.ai/contato/)

## Prévia e publicação no Render

O **Static Site** usa a branch `main` de `aondaai/quittagov`, com build `npm run build` e diretório de publicação `dist`. A variável de build `SKIP_INSTALL_DEPS=true` pula a instalação automática porque o projeto não tem dependências. O `render.yaml` registra esses campos e os cabeçalhos. O arquivo também pode ser usado como Blueprint se for preciso replicar o serviço em outro workspace. [Referência de Blueprints](https://render.com/docs/blueprint-spec)

1. Use a URL `onrender.com` atribuída ao serviço para conferir a navegação, `/404.html`, o destino do contato e os cabeçalhos de segurança. A prévia tem `noindex` no HTML e no cabeçalho `X-Robots-Tag`. Se o JSON-LD da home for alterado, atualize o hash da CSP no Render e no `render.yaml`.
2. Após a validação institucional do conteúdo, do atendimento e dos ativos públicos, adicione `quitta.org` em **Settings → Custom Domains**. Ao adicionar o domínio raiz, o Render associa `www.quitta.org` e redireciona para `quitta.org`. Use os registros DNS fornecidos pelo painel, preserve os registros de e-mail e confirme HTTPS em ambos. [Domínios personalizados no Render](https://render.com/docs/custom-domains)
3. Quando a indexação for aprovada, remova a meta `noindex` da home de produção e ajuste a regra `X-Robots-Tag` para manter o bloqueio nos ambientes e nas páginas que devem ficar fora do índice. Confira o canonical, o sitemap e a imagem de compartilhamento no domínio final.
