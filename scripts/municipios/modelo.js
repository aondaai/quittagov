// Transforma os números brutos do município nas contas do relatório.
import { EXERCICIO } from './siconfi.js';

const ANTERIOR = EXERCICIO - 1;

// Recebimentos sobre saldo da dívida ativa no conjunto dos municípios paulistas, sem a
// capital. Cartilha do TCESP (1ª ed., out. 2026), Quadro 3, p. 14.
export const REFERENCIA_SP = { 2023: 4.6, 2024: 4.4, 2025: 3.6 };

const TOLERANCIA_CONCILIACAO = 5;
const VARIACAO_GRANDE = 25;

const porcento = (parte, todo) => (todo > 0 ? (parte / todo) * 100 : null);

export function saldos(estoque) {
  const bruto = estoque.curtoPrazo + estoque.tributaria + estoque.naoTributaria;
  return { ...estoque, bruto, liquido: bruto - estoque.ajuste };
}

export function calcularRelatorio(municipio, tcesp = null) {
  const abertura = saldos(municipio.estoque[ANTERIOR]);
  const aberturaAnterior = saldos(municipio.estoque[ANTERIOR - 1]);
  const fechamento = saldos(municipio.estoque[EXERCICIO]);
  const receita = municipio.receita[EXERCICIO];
  const receitaAnterior = municipio.receita[ANTERIOR];

  // Quando o balanço não tem saldo nas contas de dívida ativa, a base é o saldo do TCESP.
  const temConta = abertura.liquido > 0 && fechamento.liquido > 0;
  if (!temConta && !tcesp) throw new Error(`${municipio.nome}: sem saldo de dívida ativa no balanço nem no TCESP.`);
  const base = temConta ? abertura.liquido : tcesp.saldoFinal2024;

  // O Tesouro reúne prefeitura, autarquias e fundos. O TCESP separa a prefeitura.
  const temReceitaAnterior = receitaAnterior.dividaAtiva > 0;
  let recuperacaoAnterior = null;
  if (temReceitaAnterior && aberturaAnterior.liquido > 0) {
    recuperacaoAnterior = { taxa: porcento(receitaAnterior.dividaAtiva, aberturaAnterior.liquido), fonte: 'tesouro' };
  } else if (tcesp) {
    recuperacaoAnterior = { taxa: porcento(tcesp.recebido2024, tcesp.saldoInicial2024), fonte: 'tcesp' };
  }

  const taxa = porcento(receita.dividaAtiva, base);
  const referencia = municipio.uf === 'SP' ? REFERENCIA_SP[EXERCICIO] : null;
  const variacaoEstoque = temConta ? ((fechamento.bruto - abertura.bruto) / abertura.bruto) * 100 : null;
  const diferencaTcesp = temConta && tcesp
    ? ((abertura.liquido - tcesp.saldoFinal2024) / tcesp.saldoFinal2024) * 100
    : null;

  return {
    municipio,
    tcesp,
    exercicio: EXERCICIO,
    temConta,
    abertura,
    fechamento,
    base,
    receita,
    pesoDoAjuste: temConta ? porcento(fechamento.ajuste, fechamento.bruto) : null,
    recebidoAnterior: temReceitaAnterior ? receitaAnterior.dividaAtiva : null,
    taxa,
    taxaBruta: temConta ? porcento(receita.dividaAtiva, abertura.bruto) : null,
    recuperacaoAnterior,
    referencia,
    variacaoEstoque,
    variacaoGrande: variacaoEstoque !== null && Math.abs(variacaoEstoque) >= VARIACAO_GRANDE,
    recebimentoAtipico: recuperacaoAnterior !== null && taxa >= 5 && taxa >= 2 * recuperacaoAnterior.taxa,
    anosDeReceita: temConta && receita.tributariaPropria > 0 ? fechamento.bruto / receita.tributariaPropria : null,
    pesoNaReceita: porcento(receita.dividaAtiva, receita.tributariaPropria),
    diferencaTcesp,
    divergeDoTcesp: diferencaTcesp !== null && Math.abs(diferencaTcesp) > TOLERANCIA_CONCILIACAO,
    umPorCento: (temConta ? fechamento.bruto : base) / 100,
    ateReferencia: referencia !== null && taxa < referencia ? (base * referencia) / 100 - receita.dividaAtiva : null,
  };
}

// Formatação em português.
const numero = (valor, casas) =>
  valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

// Espaço fixo entre a moeda, o número e a unidade, para o valor não quebrar no celular.
export const reais = (valor) => escreverReais(valor).replaceAll(' ', '\u00a0');

function escreverReais(valor) {
  const absoluto = Math.abs(valor);
  if (absoluto >= 999_500_000) {
    const bilhoes = numero(valor / 1e9, 2);
    return `R$ ${bilhoes} ${Math.abs(valor) / 1e9 < 1.995 ? 'bilhão' : 'bilhões'}`;
  }
  if (absoluto >= 999_500) {
    const milhoes = numero(valor / 1e6, 1);
    return `R$ ${milhoes} ${Math.abs(valor) / 1e6 < 1.95 ? 'milhão' : 'milhões'}`;
  }
  if (absoluto >= 1000) return `R$ ${numero(valor / 1e3, 0)} mil`;
  return `R$ ${numero(valor, 0)}`;
}

export const percentual = (valor, casas = 1) => `${numero(valor, casas)}%`;
export const decimal = (valor, casas = 1) => numero(valor, casas);
