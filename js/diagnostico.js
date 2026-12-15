const form = document.querySelector('#diagnostico-form');
const prepared = document.querySelector('#diagnostico-preparado');
const message = document.querySelector('#diagnostico-mensagem');
const status = document.querySelector('#diagnostico-status');
const emailLink = document.querySelector('#diagnostico-abrir-email');
const copyButton = document.querySelector('#diagnostico-copiar');
const contact = new URL(document.querySelector('#diagnostico-email').href);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(form);
  const municipality = fields.get('municipio').trim();
  const state = fields.get('uf');
  const department = fields.get('area');
  const email = fields.get('email').trim();
  const priority = fields.get('prioridade');
  const lines = [
    'Olá, equipe da Quitta Gov.',
    '',
    'Gostaríamos de conversar sobre o diagnóstico da dívida ativa do nosso município.',
    '',
    `Município e UF: ${municipality} / ${state}`,
    `Área: ${department}`,
    `E-mail institucional: ${email}`,
  ];
  if (priority) lines.push(`Prioridade: ${priority}`);

  message.value = lines.join('\n');
  const subject = contact.searchParams.get('subject');
  emailLink.href = `${contact.protocol}${contact.pathname}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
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
