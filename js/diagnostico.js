import { composeRequest, mailtoHref } from './mensagem.js';

const form = document.querySelector('#diagnostico-form');
const prepared = document.querySelector('#diagnostico-preparado');
const message = document.querySelector('#diagnostico-mensagem');
const status = document.querySelector('#diagnostico-status');
const emailLink = document.querySelector('#diagnostico-abrir-email');
const copyButton = document.querySelector('#diagnostico-copiar');
const contact = new URL(document.querySelector('#diagnostico-email').href);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const entries = [...form.querySelectorAll('[data-label]')].map((field) => [field.dataset.label, field.value]);
  const lines = composeRequest({ intro: form.dataset.intro, entries });

  message.value = lines.join('\n');
  emailLink.href = mailtoHref(contact.pathname, contact.searchParams.get('subject'), lines);
  prepared.hidden = false;
  message.focus();
  status.textContent = 'E-mail preparado para revisão e envio.';
});

form.addEventListener('input', () => {
  prepared.hidden = true;
  status.textContent = '';
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Mensagem copiada.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'Use a opção de copiar do seu dispositivo para copiar o texto selecionado.';
  }
});

form.hidden = false;
