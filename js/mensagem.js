export function composeRequest({ intro, entries }) {
  const lines = ['Olá, equipe da Quitta Gov.', '', intro, ''];
  for (const [label, value] of entries) {
    const text = typeof value === 'string' ? value.trim() : '';
    if (label && text) lines.push(`${label}: ${text}`);
  }
  return lines;
}

export function mailtoHref(address, subject, lines) {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
}
