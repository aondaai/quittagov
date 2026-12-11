import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyRating } from '../js/rating.js';

test('soma as cinco dimensões e classifica o cenário inicial', () => {
  assert.deepEqual(classifyRating([12, 14, 10, 15, 11]), {
    score: 62, grade: 'B', adjustment: 75,
  });
});

test('aplica as classes e os ajustes de referência nos limites', () => {
  const cases = [
    { values: [0, 0, 0, 0, 0], score: 0, grade: 'D', adjustment: 100 },
    { values: [0, 0, 0, 0, 19], score: 19, grade: 'D', adjustment: 100 },
    { values: [20, 0, 0, 0, 0], score: 20, grade: 'C', adjustment: 95 },
    { values: [20, 20, 4, 0, 0], score: 44, grade: 'C', adjustment: 95 },
    { values: [20, 20, 5, 0, 0], score: 45, grade: 'B', adjustment: 75 },
    { values: [20, 20, 20, 9, 0], score: 69, grade: 'B', adjustment: 75 },
    { values: [20, 20, 20, 10, 0], score: 70, grade: 'A', adjustment: 50 },
    { values: [20, 20, 20, 20, 20], score: 100, grade: 'A', adjustment: 50 },
  ];

  for (const { values, ...expected } of cases) {
    assert.deepEqual(classifyRating(values), expected, 'pontuação: ' + expected.score);
  }
});

test('o critério automático prevalece sem usar pontuação', () => {
  const highestScores = [20, 20, 20, 20, 20];

  assert.deepEqual(classifyRating(highestScores, true), { score: null, grade: 'D', adjustment: 100 });
  assert.deepEqual(classifyRating([], true), { score: null, grade: 'D', adjustment: 100 });
  assert.deepEqual(classifyRating(highestScores, false), { score: 100, grade: 'A', adjustment: 50 });
});

test('rejeita dimensões ausentes, excedentes ou fora da escala inteira', () => {
  const invalidScores = [
    null,
    [],
    new Array(5),
    [0, 0, 0, 0, 0, 0],
    [-1, 0, 0, 0, 0],
    [0, 21, 0, 0, 0],
    [0, 0, 3.5, 0, 0],
    [0, 0, 0, Infinity, 0],
    [0, 0, 0, 0, '20'],
  ];

  for (const scores of invalidScores) {
    assert.equal(classifyRating(scores), null, JSON.stringify(scores));
  }
});
