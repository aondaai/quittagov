import { articles } from '../academy/content.js';

export const siteUrl = 'https://quitta.org';

const academyPath = '/academy/';
const diagnosisPath = '/diagnostico-divida-ativa-municipal/';
const academyUrl = `${siteUrl}${academyPath}`;
const organizationId = `${siteUrl}/#organizacao`;
const imageUrl = `${siteUrl}/assets/og-quitta-gov.png`;
const tcespUrl = 'https://www.tce.sp.gov.br/publicacoes/classificacao-creditos-divida-ativa-gestao-eficiente-cobranca-e-securitizacao';
const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: 'Quitta Gov',
  url: `${siteUrl}/`,
  parentOrganization: {
    '@type': 'Organization', name: 'Quitta AI Ltda', url: 'https://quitta.ai/', taxID: '68.746.576/0001-36',
  },
};
const hubTitle = 'Academy | Gestão da dívida ativa municipal | Quitta Gov';
const hubDescription = 'Guias da Quitta Gov sobre dívida ativa municipal, classificação por recuperabilidade, ajuste para perdas, cobrança seletiva e cartilha do TCESP.';
const publicationDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function articlePath(slug) {
  return `${academyPath}${slug}/`;
}

const homeCrumb = { name: 'Quitta Gov', path: '/' };
const academyCrumb = { name: 'Academy', path: academyPath };

const logo = `<a class="logo" href="/" aria-label="Quitta Gov, início">
            <svg class="mark" width="30" height="26" aria-hidden="true" focusable="false">
              <use href="/assets/q-mark.svg#q-mark" />
            </svg>
            <span class="wordmark">quitta<span class="dot">.</span></span><span class="gov-tag">Gov</span>
          </a>`;

function documentLayout({ title, description, path, crumbs, schema, content, isArticle = false }) {
  const url = `${siteUrl}${path}`;
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#navegacao`,
    itemListElement: crumbs.map(({ path: crumbPath, name }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: `${siteUrl}${crumbPath}`,
    })),
  };
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      breadcrumbSchema,
      ...schema,
    ],
  }).replaceAll('<', '\\u003c');

  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#F4F7F4">
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDescription}">
    <link rel="canonical" href="${url}">
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/assets/icon-180.png">
    <link rel="stylesheet" href="/css/tokens.css">
    <link rel="stylesheet" href="/css/components.css">
    <link rel="stylesheet" href="/css/academy.css">
    <meta property="og:type" content="${isArticle ? 'article' : 'website'}">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:site_name" content="Quitta Gov">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${safeTitle}">
    <meta property="og:description" content="${safeDescription}">
    <meta property="og:image" content="${imageUrl}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Quitta Gov: receita pública em dia, do lembrete à dívida ativa">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${structuredData}</script>
    <script type="module" src="/js/main.js"></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Pular para o conteúdo</a>
    <header class="site-header">
      <div class="wrap nav-in">
        ${logo}
        <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" hidden>
          Menu <span aria-hidden="true">☰</span>
        </button>
        <nav class="site-nav" id="site-nav" aria-label="Navegação principal">
          <a href="/#publicos">Para quem</a>
          <a href="/autarquias/">Autarquias</a>
          <a href="/#solucoes">Como ajudamos</a>
          <a href="/#contratar">Como contratar</a>
          <a href="${diagnosisPath}">Diagnóstico</a>
          <a class="academy-nav-link" href="${academyPath}" aria-current="${isArticle ? 'true' : 'page'}">Academy</a>
        </nav>
        <a class="q-btn q-btn-small q-btn-nav" href="${diagnosisPath}">Falar com a Quitta <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <main id="main" tabindex="-1">
      <div class="academy-breadcrumb-band">
        <nav class="wrap academy-breadcrumb" aria-label="Caminho da página">
          <ol>
            ${crumbs.map(({ path: crumbPath, name }, index) => {
              const label = escapeHtml(name);
              return index === crumbs.length - 1
                ? `<li><span aria-current="page">${label}</span></li>`
                : `<li><a href="${crumbPath}">${label}</a></li>`;
            }).join('\n            ')}
          </ol>
        </nav>
      </div>
      ${content}
    </main>
    <footer class="site-footer">
      <div class="wrap footer-in">
        <div>
          ${logo}
          <p>Receita pública em dia, do lembrete à dívida ativa.</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <a href="/">Início</a>
          <a href="/autarquias/">Autarquias</a>
          <a href="${academyPath}">Academy</a>
          <a href="${diagnosisPath}">Diagnóstico</a>
          <a href="/privacidade/">Privacidade</a>
        </nav>
        <p class="footer-note">Quitta Gov, uma solução da Quitta AI Ltda, CNPJ 68.746.576/0001-36. Iniciativa privada independente.</p>
      </div>
    </footer>
  </body>
</html>
`;
}

function guideCard({ slug, title, category, readTime, description }) {
  return `<li class="academy-card">
              <p class="academy-meta"><span>${escapeHtml(category)}</span><span>${readTime} min</span></p>
              <h3><a href="${articlePath(slug)}">${escapeHtml(title)}</a></h3>
              <p>${escapeHtml(description)}</p>
              <span class="academy-card-arrow" aria-hidden="true">↗</span>
            </li>`;
}

const hubContent = `<section class="academy-hero dark-section" aria-labelledby="academy-title">
        <div class="wrap academy-hero-grid">
          <div>
            <p class="q-eyebrow"><span aria-hidden="true"></span>Quitta Gov Academy</p>
            <h1 id="academy-title">Dívida ativa municipal, <em>na prática.</em></h1>
            <p class="academy-lead">Guias para Fazenda, Procuradoria, Contabilidade e Controladoria organizarem a carteira, estimarem perdas e priorizarem a cobrança.</p>
            <a class="q-btn q-btn-lime" href="#guias">Explorar os guias <span aria-hidden="true">↓</span></a>
          </div>
          <div class="academy-reference">
            <img src="/assets/cartilha-tcesp.webp" alt="" width="512" height="725" decoding="async">
            <div>
              <p class="academy-meta">Fonte oficial</p>
              <h2>Cartilha do TCESP</h2>
              <p>Orientações aos municípios sobre classificação de créditos, cobrança e securitização.</p>
              <a class="q-link" href="${articlePath('cartilha-divida-ativa-tcesp')}">Ler o guia de aplicação <span aria-hidden="true">↗</span></a>
              <a class="q-link" href="${tcespUrl}">Ver publicação oficial <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>
      <section class="section academy-guides" id="guias" aria-labelledby="guias-title">
        <div class="wrap">
          <div class="sec-head">
            <h2 id="guias-title">Guias de dívida ativa</h2>
            <p>Comece pelos fundamentos ou vá direto à decisão que sua equipe precisa tomar.</p>
          </div>
          <ul class="academy-card-grid" role="list">
            ${articles.map(guideCard).join('\n            ')}
          </ul>
        </div>
      </section>
      <section class="academy-contact" aria-labelledby="academy-contact-title">
        <div class="wrap academy-contact-inner">
          <div>
            <h2 id="academy-contact-title">Por onde sua entidade pode começar?</h2>
            <p>A Quitta Gov oferece um diagnóstico preliminar com dados públicos, para prefeituras, autarquias e conselhos.</p>
          </div>
          <div class="academy-contact-actions">
            <a class="q-btn q-btn-primary" href="${diagnosisPath}">Diagnóstico municipal <span aria-hidden="true">↗</span></a>
            <a class="q-link" href="/autarquias/#contato">Contato para autarquias <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>`;

const hub = {
  path: academyPath,
  html: documentLayout({
    title: hubTitle,
    description: hubDescription,
    path: academyPath,
    crumbs: [homeCrumb, academyCrumb],
    schema: [
      {
        '@type': 'CollectionPage',
        '@id': academyUrl,
        url: academyUrl,
        name: hubTitle,
        description: hubDescription,
        inLanguage: 'pt-BR',
        publisher: { '@id': organizationId },
        breadcrumb: { '@id': `${academyUrl}#navegacao` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: articles.map(({ slug, title }, index) => ({
            '@type': 'ListItem', position: index + 1, name: title, url: `${siteUrl}${articlePath(slug)}`,
          })),
        },
      },
    ],
    content: hubContent,
  }),
};

function articlePage(article) {
  const { slug, title, description, category, readTime, publishedOn, summary, sections, sources, related } = article;
  const path = articlePath(slug);
  const url = `${siteUrl}${path}`;
  const publishedTime = publishedOn
    ? `<time datetime="${publishedOn}">${publicationDate.format(new Date(publishedOn))}</time>`
    : '';
  const content = `<article aria-labelledby="guia-title">
        <header class="academy-article-hero">
          <div class="wrap academy-article-heading">
            <p class="q-eyebrow"><span aria-hidden="true"></span>${escapeHtml(category)}</p>
            <h1 id="guia-title">${escapeHtml(title)}</h1>
            <p class="academy-article-summary">${escapeHtml(summary)}</p>
            <p class="academy-meta"><span>Por Quitta Gov</span><span>${readTime} min de leitura</span>${publishedTime}</p>
          </div>
        </header>
        <div class="wrap academy-reading-grid">
          <aside class="academy-sidebar">
            <nav class="academy-toc" aria-labelledby="academy-toc-title">
              <p id="academy-toc-title">Neste guia</p>
              <ul role="list">
                ${sections.map(({ id, title: heading }) => `<li><a href="#${id}">${escapeHtml(heading)}</a></li>`).join('\n                ')}
                <li><a href="#fontes">Fontes e referências</a></li>
              </ul>
            </nav>
          </aside>
          <div class="academy-prose">
            ${sections.map(({ id, title: heading, html }) => `<section aria-labelledby="${id}">
              <h2 id="${id}">${escapeHtml(heading)}</h2>
              ${html.trim()}
            </section>`).join('\n            ')}
            <section class="academy-sources" aria-labelledby="fontes">
              <h2 id="fontes">Fontes e referências</h2>
              <ul role="list">
                ${sources.map(({ label, url: sourceUrl, note }) => `<li><a href="${escapeHtml(sourceUrl)}">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>
                  <p>${escapeHtml(note)}</p></li>`).join('\n                ')}
              </ul>
            </section>
          </div>
        </div>
      </article>
      <section class="section academy-guides academy-related" aria-labelledby="related-title">
        <div class="wrap">
          <div class="academy-related-heading">
            <h2 id="related-title">Continue na Academy</h2>
            <a class="q-link" href="${academyPath}">Ver todos os guias <span aria-hidden="true">↗</span></a>
          </div>
          <ul class="academy-card-grid" role="list">
            ${related.map((relatedSlug) => guideCard(articles.find((guide) => guide.slug === relatedSlug))).join('\n            ')}
          </ul>
        </div>
      </section>`;

  return {
    path,
    html: documentLayout({
      title: `${title} | Quitta Gov`,
      description,
      path,
      crumbs: [homeCrumb, academyCrumb, { name: title, path }],
      schema: [
        {
          '@type': 'WebPage', '@id': url, url, name: title, inLanguage: 'pt-BR',
          breadcrumb: { '@id': `${url}#navegacao` },
          isPartOf: { '@id': academyUrl },
        },
        {
          '@type': 'Article',
          '@id': `${url}#artigo`,
          mainEntityOfPage: { '@id': url },
          headline: title,
          description,
          inLanguage: 'pt-BR',
          articleSection: category,
          datePublished: publishedOn,
          author: { '@id': organizationId },
          publisher: { '@id': organizationId },
          citation: sources.map(({ url: sourceUrl }) => sourceUrl),
        },
      ],
      content,
      isArticle: true,
    }),
  };
}

export const academyPages = [hub, ...articles.map(articlePage)];
