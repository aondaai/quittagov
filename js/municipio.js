// Pedido do relatório por município. O contato vai para dois destinos da Quitta: a API de
// leads, que grava, e o FormSubmit, que avisa a equipe por e-mail. Vale como recebido se
// um dos dois confirmar. Se nenhum confirmar, a página diz isso e libera o relatório.
export const API_LEADS = 'https://app.quitta.ai/api/v1/site/leads';
export const AVISO_EMAIL = 'https://formsubmit.co/ajax/angelo@quitta.ai';
const LIMITE_MS = 8000;

const comLimite = (promessa, limite) => new Promise((resolver) => {
  const espera = setTimeout(() => resolver(false), limite);
  promessa.catch(() => false).then((ok) => {
    clearTimeout(espera);
    resolver(ok);
  });
});

export function montarPedido(campos, { municipio, uf, pagina }) {
  const limpo = (nome) => String(campos.get(nome) ?? '').trim();
  return {
    nome: limpo('nome'),
    // A API só guarda alguns campos: a área segue junto do nome da prefeitura para não se perder.
    empresa: `Prefeitura de ${municipio}/${uf} (${limpo('area')})`,
    email: limpo('email'),
    telefone: limpo('telefone'),
    tipo: 'diagnostico',
    origem: 'quitta.org',
    pagina,
  };
}

export async function enviarPedido(pedido, { buscar = fetch, limite = LIMITE_MS } = {}) {
  const gravado = comLimite(buscar(API_LEADS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(pedido),
    keepalive: true,
  }).then((resposta) => resposta.ok), limite);

  const avisado = comLimite(buscar(AVISO_EMAIL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams({
      ...pedido,
      _subject: `Relatório por município: ${pedido.empresa}`,
      _template: 'table',
    }),
    keepalive: true,
  }).then((resposta) => (resposta.ok ? resposta.json() : {}))
    // Antes de o endereço ser ativado, o FormSubmit responde 200 com success "false".
    .then((corpo) => String(corpo.success) === 'true'), limite);

  // O primeiro destino que confirmar já libera; só falha quando os dois falham.
  const confirmar = (envio) => envio.then((ok) => (ok ? true : Promise.reject(new Error('sem confirmação'))));
  return Promise.any([confirmar(gravado), confirmar(avisado)]).catch(() => false);
}

function iniciar(form) {
  const botao = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#relatorio-status');
  const falha = document.querySelector('#relatorio-falha');
  const { municipio, uf, relatorio } = form.dataset;
  let enviando = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (enviando) return;
    const campos = new FormData(form);
    // Campo invisível: só robôs preenchem.
    if (campos.get('site')) return;

    enviando = true;
    botao.setAttribute('aria-disabled', 'true');
    status.textContent = 'Enviando…';
    const pedido = montarPedido(campos, { municipio, uf, pagina: location.pathname });
    if (await enviarPedido(pedido)) {
      status.textContent = 'Recebido. Abrindo o relatório…';
      location.assign(relatorio);
      return;
    }

    enviando = false;
    botao.removeAttribute('aria-disabled');
    status.textContent = '';
    const email = document.querySelector('#relatorio-email');
    const corpo = [pedido.empresa, pedido.nome, pedido.email, pedido.telefone].filter(Boolean).join('\r\n');
    email.href = `${email.href.split('&body=')[0]}&body=${encodeURIComponent(corpo)}`;
    form.hidden = true;
    falha.hidden = false;
    falha.querySelector('a').focus();
  });
  form.hidden = false;
}

const form = globalThis.document?.querySelector('#relatorio-form');
if (form) iniciar(form);
