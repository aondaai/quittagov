# Quitta Gov

Landing page institucional para a assessoria em dívida ativa municipal, voltada a equipes de Fazenda, Procuradoria e Controladoria. O site é estático, em HTML, CSS e JavaScript, com conteúdo essencial disponível sem JavaScript. Os cálculos acontecem no navegador.

## Desenvolvimento local

Requer Python 3 e Node.js 22 ou posterior. O projeto não tem dependências de execução.

```sh
npm run dev
npm test
```

A prévia usa [http://127.0.0.1:4173/](http://127.0.0.1:4173/). O servidor local simples serve a página 404 própria em `/404.html`. Na Vercel, esse arquivo é usado para rotas inexistentes.

## Referências e ativos

- TCESP, *Classificação de créditos da dívida ativa, gestão eficiente da cobrança e securitização*, 1ª ed., outubro de 2026. As páginas 13–15 fundamentam os indicadores e as páginas 36–37 fundamentam as classes e os ajustes iniciais. A matriz de entregáveis está na seção correspondente da home. [Publicação oficial](https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao)
- Identidade visual The Settled Ledger, com referência em `aondaai/quittawebpage-`, `main`, SHA `93087beb05316ee12daf87c61c65ddc4487a098e`. O símbolo e os ícones foram obtidos da página pública e correspondem ao SHA de referência. A landing implementa os estilos a partir dos tokens do handoff. [Site da Quitta](https://quitta.ai/)
- Gloock, Outfit e Geist Mono são servidas localmente em WOFF2, com as respectivas licenças SIL Open Font License em `assets/fonts/`. A imagem de compartilhamento tem 1200 × 630 px e usa a própria identidade da página.

## Conversão e privacidade

O CTA leva ao [formulário institucional da Quitta](https://quitta.ai/contato/). A página orienta os gestores a enviar somente dados institucionais e identifica o destino externo. Esta versão não tem endpoint, variáveis de ambiente, analytics nem transmissão de valores dos simuladores. Para ativar captação própria, confirmar o destino e o responsável pelo tratamento, revisar o aviso e integrar a validação, a proteção antispam e a confirmação real do recebimento.

## Prévia e publicação na Vercel

1. A partir do repositório `aondaai/quittagov`, importe o projeto na Vercel com o preset **Other** e o diretório raiz do repositório. Desative o comando de build. A raiz contém os arquivos estáticos.
2. Valide a prévia atribuída pela Vercel, incluindo a página 404, os cabeçalhos em `vercel.json`, a navegação e o destino do contato. A prévia tem `noindex` no HTML e no cabeçalho HTTP. Se o JSON-LD da home for alterado, atualize o hash correspondente na CSP.
3. Após a validação institucional do conteúdo, do atendimento e dos ativos públicos, adicione `quitta.org` como domínio principal e configure o redirecionamento de `www.quitta.org` para `quitta.org`. Use os registros DNS fornecidos pelo painel da Vercel e confirme HTTPS em ambos.
4. Quando a indexação for aprovada, libere somente a página institucional de produção. Remova nela a meta `noindex` e restrinja o cabeçalho de bloqueio ao ambiente de prévia e às demais páginas que precisam dele. Confira o canonical, o sitemap e a imagem de compartilhamento no domínio final.
