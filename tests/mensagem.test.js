import assert from 'node:assert/strict';
import test from 'node:test';
import { composeRequest, mailtoHref } from '../js/mensagem.js';

test('monta a mensagem com a saudação, a introdução e os campos preenchidos', () => {
  const lines = composeRequest({
    intro: 'Gostaríamos de conversar sobre a cobrança da nossa entidade.',
    entries: [
      ['Entidade', '  SAAE de Exemplo '],
      ['UF', 'SP'],
      ['Prioridade', ''],
      ['E-mail institucional', 'cobranca@saae.exemplo.gov.br'],
    ],
  });

  assert.deepEqual(lines, [
    'Olá, equipe da Quitta Gov.',
    '',
    'Gostaríamos de conversar sobre a cobrança da nossa entidade.',
    '',
    'Entidade: SAAE de Exemplo',
    'UF: SP',
    'E-mail institucional: cobranca@saae.exemplo.gov.br',
  ]);
});

test('ignora campos sem rótulo ou sem texto', () => {
  const lines = composeRequest({ intro: 'Olá.', entries: [['', 'x'], ['Área', '   '], ['Área', undefined]] });

  assert.deepEqual(lines, ['Olá, equipe da Quitta Gov.', '', 'Olá.', '']);
});

test('codifica o assunto e o corpo do e-mail com quebras de linha CRLF', () => {
  const href = mailtoHref('angelo@quitta.ai', 'Quitta Gov para autarquias', ['Linha 1', 'Ação & 2']);

  assert.equal(
    href,
    'mailto:angelo@quitta.ai?subject=Quitta%20Gov%20para%20autarquias&body=Linha%201%0D%0AA%C3%A7%C3%A3o%20%26%202',
  );
});
