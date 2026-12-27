const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const campo = document.querySelector('#busca-municipio');
const status = document.querySelector('#busca-status');
const itens = [...document.querySelectorAll('#municipios li')].map((item) => [item, normalizar(item.textContent)]);

campo.addEventListener('input', () => {
  const termo = normalizar(campo.value);
  let visiveis = 0;
  for (const [item, nome] of itens) {
    item.hidden = !nome.includes(termo);
    if (!item.hidden) visiveis += 1;
  }
  status.textContent = !termo ? '' : visiveis === 1 ? '1 município encontrado.' : `${visiveis} municípios encontrados.`;
});

document.querySelector('#busca').hidden = false;
