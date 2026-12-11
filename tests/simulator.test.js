import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateImpact } from '../js/simulator.js';

const example = {
  stock: 200_000_000,
  currentRate: 3.6,
  scenarioRate: 5,
  annualCost: 180_000,
};

test('calcula o cenário de referência e usa o incremento bruto no múltiplo', () => {
  const result = calculateImpact(example);

  assert.equal(result.current, 7_200_000);
  assert.equal(result.scenario, 10_000_000);
  assert.equal(result.increase, 2_800_000);
  assert.equal(result.net, 2_620_000);
  assert.equal(result.multiple.toFixed(2), '15.56');
});

test('aceita estoque e custo zero e taxas nos limites', () => {
  assert.deepEqual(calculateImpact({
    stock: 0, currentRate: 0, scenarioRate: 100, annualCost: 0,
  }), { current: 0, scenario: 0, increase: 0, net: 0, multiple: null });
  assert.deepEqual(calculateImpact({
    stock: 1_000, currentRate: 0, scenarioRate: 100, annualCost: 0,
  }), { current: 0, scenario: 1_000, increase: 1_000, net: 1_000, multiple: null });
});

test('preserva o sinal ao simular uma taxa menor', () => {
  assert.deepEqual(calculateImpact({
    stock: 100_000, currentRate: 9, scenarioRate: 5, annualCost: 1_000,
  }), { current: 9_000, scenario: 5_000, increase: -4_000, net: -5_000, multiple: -4 });
});

test('calcula taxas e custos fracionários sem truncamento', () => {
  const result = calculateImpact({
    stock: 1_010, currentRate: 2.25, scenarioRate: 4.75, annualCost: 0.25,
  });

  assert.ok(Math.abs(result.current - 22.725) < 1e-9);
  assert.ok(Math.abs(result.scenario - 47.975) < 1e-9);
  assert.ok(Math.abs(result.increase - 25.25) < 1e-9);
  assert.ok(Math.abs(result.net - 25) < 1e-9);
  assert.ok(Math.abs(result.multiple - 101) < 1e-9);
});

test('mantém os resultados brutos sem custo anual informado', () => {
  assert.deepEqual(calculateImpact({
    stock: 200_000_000, currentRate: 3.6, scenarioRate: 5,
  }), { current: 7_200_000, scenario: 10_000_000, increase: 2_800_000, net: null, multiple: null });
});

test('rejeita entradas ausentes, não finitas e fora dos limites', () => {
  const invalidInputs = [
    { stock: -1 }, { stock: Infinity }, { stock: '100' },
    { currentRate: NaN }, { currentRate: -0.1 }, { currentRate: 100.1 },
    { scenarioRate: undefined }, { scenarioRate: -1 }, { scenarioRate: 101 },
    { annualCost: -1 }, { annualCost: Infinity }, { annualCost: '' },
  ];

  for (const input of invalidInputs) {
    assert.equal(calculateImpact({ ...example, ...input }), null, JSON.stringify(input));
  }
});

test('trata resultados além do limite numérico sem exibir infinito', () => {
  assert.deepEqual(calculateImpact({
    stock: Number.MAX_VALUE, currentRate: 0, scenarioRate: 100,
  }), {
    current: 0, scenario: Number.MAX_VALUE, increase: Number.MAX_VALUE, net: null, multiple: null,
  });
  assert.equal(calculateImpact({
    stock: Number.MAX_VALUE, currentRate: 100, scenarioRate: 0, annualCost: Number.MAX_VALUE,
  }), null);
  assert.equal(calculateImpact({
    stock: 1_000, currentRate: 0, scenarioRate: 100, annualCost: Number.MIN_VALUE,
  }), null);
});
