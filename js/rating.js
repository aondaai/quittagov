const ranges = [
  { minimum: 70, grade: 'A', adjustment: 50 },
  { minimum: 45, grade: 'B', adjustment: 75 },
  { minimum: 20, grade: 'C', adjustment: 95 },
  { minimum: 0, grade: 'D', adjustment: 100 },
];

export function classifyRating(dimensions, automatic = false) {
  if (automatic) {
    return { score: null, grade: 'D', adjustment: 100 };
  }
  if (!Array.isArray(dimensions) || dimensions.length !== 5) {
    return null;
  }

  let score = 0;
  for (const points of dimensions) {
    if (!Number.isInteger(points) || points < 0 || points > 20) {
      return null;
    }
    score += points;
  }

  const { grade, adjustment } = ranges.find(({ minimum }) => score >= minimum);
  return { score, grade, adjustment };
}

function connectRating(form) {
  const automatic = form.elements.namedItem('automatic');
  const result = form.querySelector('#rating-result');
  const dimensions = Array.from(form.querySelectorAll('input[type="range"]'), (input) => ({
    input,
    output: form.querySelector('#value-' + input.name),
  }));

  function update() {
    const scores = dimensions.map(({ input, output }) => {
      input.disabled = automatic.checked;
      if (output.value !== input.value) {
        output.value = input.value;
      }
      return input.valueAsNumber;
    });
    const classification = classifyRating(scores, automatic.checked);
    if (classification === null) {
      result.textContent = 'Informe de 0 a 20 pontos inteiros por dimensão.';
      return;
    }

    const { score, grade, adjustment } = classification;
    const summary = score === null
      ? 'Critério automático aplicado.'
      : score + ' de 100 pontos.';
    const message = summary + ' Classe ' + grade + '. Ajuste inicial de ' + adjustment + '%.';
    if (result.textContent !== message) {
      result.textContent = message;
    }
  }

  form.addEventListener('input', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  update();
  form.hidden = false;
}

const form = globalThis.document?.getElementById('rating-form');
if (form) {
  connectRating(form);
}
