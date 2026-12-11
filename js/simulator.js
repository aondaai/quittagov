const isNonNegative = (value) => Number.isFinite(value) && value >= 0;
const isRate = (value) => isNonNegative(value) && value <= 100;

export function calculateImpact({ stock, currentRate, scenarioRate, annualCost = null }) {
  if (!isNonNegative(stock) || !isRate(currentRate) || !isRate(scenarioRate)) {
    return null;
  }
  if (annualCost !== null && !isNonNegative(annualCost)) {
    return null;
  }

  const current = (stock / 100) * currentRate;
  const scenario = (stock / 100) * scenarioRate;
  const increase = scenario - current;
  const net = annualCost === null ? null : increase - annualCost;
  const multiple = annualCost > 0 ? increase / annualCost : null;

  if ([current, scenario, increase, net, multiple].some((value) => (
    value !== null && !Number.isFinite(value)
  ))) {
    return null;
  }

  return { current, scenario, increase, net, multiple };
}

function connectSimulator(form) {
  const { stock, currentRate, scenarioRate, annualCost } = form.elements;
  const fields = [stock, currentRate, scenarioRate, annualCost];
  const error = document.getElementById('sim-error');
  const outputs = {
    current: document.getElementById('sim-current'),
    scenario: document.getElementById('sim-scenario'),
    increase: document.getElementById('sim-increase'),
    net: document.getElementById('sim-net'),
    multiple: document.getElementById('sim-multiple'),
  };
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const ratio = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function update() {
    const invalidFields = fields.filter((field) => !field.validity.valid);
    for (const field of fields) {
      if (invalidFields.includes(field)) {
        field.setAttribute('aria-invalid', 'true');
      } else {
        field.removeAttribute('aria-invalid');
      }
    }

    const result = invalidFields.length === 0 ? calculateImpact({
      stock: stock.valueAsNumber,
      currentRate: currentRate.valueAsNumber,
      scenarioRate: scenarioRate.valueAsNumber,
      annualCost: annualCost.value === '' ? null : annualCost.valueAsNumber,
    }) : null;
    const message = invalidFields.length > 0
      ? 'Preencha o estoque e as duas taxas. Use valores a partir de zero e taxas de 0 a 100%.'
      : result === null ? 'Use valores dentro do intervalo numérico do simulador.' : '';
    if (error.textContent !== message) {
      error.textContent = message;
    }

    for (const [key, output] of Object.entries(outputs)) {
      const value = result?.[key];
      let display = '—';
      if (value != null) {
        display = key === 'multiple' ? ratio.format(value) + '×' : currency.format(value);
      }
      if (output.textContent !== display) {
        output.textContent = display;
      }
    }
  }

  const fieldset = form.querySelector('[data-simulator-fields]');
  if (fieldset) {
    fieldset.disabled = false;
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
  });
  update();
}

const form = globalThis.document?.querySelector('[data-simulator]');
if (form) {
  connectSimulator(form);
}
