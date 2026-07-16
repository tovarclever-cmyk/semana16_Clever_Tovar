/**
 * app.js
 * Lógica principal del Gestor de Gastos: estado en memoria, cálculo de
 * totales, renderizado del DOM y manejo de eventos del formulario.
 */

/** @type {Array<{id: number, descripcion: string, monto: number, categoria: string, fecha: string}>} */
let listaGastos = [];

let categoriaActiva = 'todas';

// Referencias al DOM
const formGasto = document.getElementById('form-gasto');
const listaGastosEl = document.getElementById('lista-gastos');
const mensajeVacioEl = document.getElementById('mensaje-vacio');
const totalGeneralEl = document.getElementById('total-general');
const listaTotalesCategoriaEl = document.getElementById('lista-totales-categoria');
const tabsEl = document.querySelectorAll('.tab-btn');

/**
 * Formatea un número como moneda en soles peruanos.
 * @param {number} monto - Cantidad a formatear.
 * @returns {string} Monto formateado, ej. "S/ 120.50".
 */
function formatearMoneda(monto) {
  return `S/ ${monto.toFixed(2)}`;
}

/**
 * Genera un identificador único simple basado en la marca de tiempo.
 * @returns {number} Identificador único.
 */
function generarId() {
  return Date.now();
}

/**
 * Calcula el total general de todos los gastos registrados.
 * @param {Array<{monto: number}>} gastos - Lista de gastos.
 * @returns {number} Suma total de los montos.
 */
function calcularTotalGeneral(gastos) {
  return gastos.reduce((acumulado, gasto) => acumulado + gasto.monto, 0);
}

/**
 * Calcula el total gastado agrupado por categoría.
 * @param {Array<{categoria: string, monto: number}>} gastos - Lista de gastos.
 * @returns {Object.<string, number>} Objeto con el total por cada categoría.
 */
function calcularTotalesPorCategoria(gastos) {
  return gastos.reduce((totales, gasto) => {
    totales[gasto.categoria] = (totales[gasto.categoria] || 0) + gasto.monto;
    return totales;
  }, {});
}

/**
 * Filtra la lista de gastos según la categoría activa seleccionada.
 * @param {Array<Object>} gastos - Lista completa de gastos.
 * @param {string} categoria - Categoría a filtrar, o 'todas'.
 * @returns {Array<Object>} Lista filtrada.
 */
function filtrarPorCategoria(gastos, categoria) {
  if (categoria === 'todas') {
    return gastos;
  }
  return gastos.filter((gasto) => gasto.categoria === categoria);
}

/**
 * Ordena los gastos por fecha, del más reciente al más antiguo.
 * @param {Array<{fecha: string}>} gastos - Lista de gastos.
 * @returns {Array<Object>} Nueva lista ordenada.
 */
function ordenarPorFechaDesc(gastos) {
  return [...gastos].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}

/**
 * Muestra los mensajes de error debajo de cada campo del formulario.
 * @param {Object.<string,string>} errores - Mapa de campo a mensaje de error.
 * @returns {void}
 */
function mostrarErrores(errores) {
  Object.keys(errores).forEach((campo) => {
    const errorEl = document.getElementById(`error-${campo}`);
    if (errorEl) {
      errorEl.textContent = errores[campo];
    }
  });
}

/**
 * Limpia todos los mensajes de error del formulario.
 * @returns {void}
 */
function limpiarErrores() {
  document.querySelectorAll('.error').forEach((el) => {
    el.textContent = '';
  });
}

/**
 * Crea el elemento de lista (li) que representa un gasto individual.
 * Usa textContent para evitar inyección de HTML (seguridad).
 * @param {{id: number, descripcion: string, monto: number, categoria: string, fecha: string}} gasto
 * @returns {HTMLLIElement} Elemento de lista listo para insertar en el DOM.
 */
function crearElementoGasto(gasto) {
  const li = document.createElement('li');
  li.className = 'gasto-item';

  const desc = document.createElement('div');
  desc.className = 'gasto-desc';

  const strong = document.createElement('strong');
  strong.textContent = gasto.descripcion;

  const small = document.createElement('small');
  small.textContent = gasto.fecha;

  desc.appendChild(strong);
  desc.appendChild(small);

  const categoriaSpan = document.createElement('span');
  categoriaSpan.className = 'gasto-categoria';
  categoriaSpan.textContent = gasto.categoria;

  const montoSpan = document.createElement('span');
  montoSpan.className = 'gasto-monto';
  montoSpan.textContent = formatearMoneda(gasto.monto);

  const btnEliminar = document.createElement('button');
  btnEliminar.className = 'btn-eliminar';
  btnEliminar.type = 'button';
  btnEliminar.textContent = 'Eliminar';
  btnEliminar.addEventListener('click', () => eliminarGasto(gasto.id));

  li.appendChild(desc);
  li.appendChild(categoriaSpan);
  li.appendChild(montoSpan);
  li.appendChild(btnEliminar);

  return li;
}

/**
 * Vuelve a dibujar toda la interfaz: listado, total general y totales por categoría.
 * @returns {void}
 */
function renderizar() {
  const gastosFiltrados = ordenarPorFechaDesc(filtrarPorCategoria(listaGastos, categoriaActiva));

  // Listado de gastos
  listaGastosEl.innerHTML = '';
  mensajeVacioEl.style.display = gastosFiltrados.length === 0 ? 'block' : 'none';

  gastosFiltrados.forEach((gasto) => {
    listaGastosEl.appendChild(crearElementoGasto(gasto));
  });

  // Total general (siempre sobre todos los gastos, no solo el filtro)
  totalGeneralEl.textContent = formatearMoneda(calcularTotalGeneral(listaGastos));

  // Totales por categoría
  const totales = calcularTotalesPorCategoria(listaGastos);
  listaTotalesCategoriaEl.innerHTML = '';

  Object.keys(totales).forEach((categoria) => {
    const li = document.createElement('li');

    const nombre = document.createElement('span');
    nombre.textContent = categoria;

    const monto = document.createElement('span');
    monto.textContent = formatearMoneda(totales[categoria]);

    li.appendChild(nombre);
    li.appendChild(monto);
    listaTotalesCategoriaEl.appendChild(li);
  });
}

/**
 * Registra un nuevo gasto validado en la lista y actualiza la vista.
 * @param {{descripcion: string, monto: string, categoria: string, fecha: string}} datosFormulario
 * @returns {void}
 */
function registrarGasto(datosFormulario) {
  const nuevoGasto = {
    id: generarId(),
    descripcion: datosFormulario.descripcion.trim(),
    monto: Number(datosFormulario.monto),
    categoria: datosFormulario.categoria,
    fecha: datosFormulario.fecha
  };

  listaGastos.push(nuevoGasto);
  renderizar();
}

/**
 * Elimina un gasto de la lista según su identificador.
 * @param {number} id - Identificador del gasto a eliminar.
 * @returns {void}
 */
function eliminarGasto(id) {
  listaGastos = listaGastos.filter((gasto) => gasto.id !== id);
  renderizar();
}

/**
 * Maneja el envío del formulario: valida, registra si es válido y limpia el formulario.
 * @param {SubmitEvent} evento
 * @returns {void}
 */
function manejarEnvioFormulario(evento) {
  evento.preventDefault();
  limpiarErrores();

  const datosFormulario = {
    descripcion: document.getElementById('descripcion').value,
    monto: document.getElementById('monto').value,
    categoria: document.getElementById('categoria').value,
    fecha: document.getElementById('fecha').value
  };

  const resultado = validarGasto(datosFormulario);

  if (!resultado.esValido) {
    mostrarErrores(resultado.errores);
    return;
  }

  registrarGasto(datosFormulario);
  formGasto.reset();
}

/**
 * Cambia la categoría activa usada para filtrar el historial y actualiza la vista.
 * @param {string} categoria - Categoría seleccionada, o 'todas'.
 * @returns {void}
 */
function cambiarCategoriaActiva(categoria) {
  categoriaActiva = categoria;

  tabsEl.forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.categoria === categoria);
  });

  renderizar();
}

// --- Inicialización de eventos ---
formGasto.addEventListener('submit', manejarEnvioFormulario);

tabsEl.forEach((tab) => {
  tab.addEventListener('click', () => cambiarCategoriaActiva(tab.dataset.categoria));
});

renderizar();
