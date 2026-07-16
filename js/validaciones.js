/**
 * validaciones.js
 * Funciones puras de validación de los datos ingresados en el formulario
 * de registro de gastos. No modifican el DOM ni el estado de la app.
 */

/**
 * Valida que la descripción no esté vacía y tenga una longitud razonable.
 * @param {string} descripcion - Texto ingresado por el usuario.
 * @returns {string} Mensaje de error, o cadena vacía si es válida.
 */
function validarDescripcion(descripcion) {
  const texto = (descripcion || '').trim();

  if (texto.length === 0) {
    return 'La descripción es obligatoria.';
  }
  if (texto.length < 3) {
    return 'La descripción debe tener al menos 3 caracteres.';
  }
  if (texto.length > 60) {
    return 'La descripción no debe superar los 60 caracteres.';
  }
  return '';
}

/**
 * Valida que el monto sea un número positivo mayor que cero.
 * @param {string|number} monto - Monto ingresado por el usuario.
 * @returns {string} Mensaje de error, o cadena vacía si es válido.
 */
function validarMonto(monto) {
  const numero = Number(monto);

  if (monto === '' || monto === null || monto === undefined) {
    return 'El monto es obligatorio.';
  }
  if (Number.isNaN(numero)) {
    return 'El monto debe ser un número válido.';
  }
  if (numero <= 0) {
    return 'El monto debe ser mayor que cero.';
  }
  if (numero > 1000000) {
    return 'El monto ingresado es demasiado alto.';
  }
  return '';
}

/**
 * Valida que se haya seleccionado una categoría válida.
 * @param {string} categoria - Categoría seleccionada.
 * @returns {string} Mensaje de error, o cadena vacía si es válida.
 */
function validarCategoria(categoria) {
  const categoriasValidas = [
    'Alimentación', 'Transporte', 'Vivienda', 'Salud',
    'Educación', 'Entretenimiento', 'Otros'
  ];

  if (!categoria) {
    return 'Debes seleccionar una categoría.';
  }
  if (!categoriasValidas.includes(categoria)) {
    return 'Categoría no reconocida.';
  }
  return '';
}

/**
 * Valida que la fecha exista y no sea futura.
 * @param {string} fecha - Fecha en formato YYYY-MM-DD.
 * @returns {string} Mensaje de error, o cadena vacía si es válida.
 */
function validarFecha(fecha) {
  if (!fecha) {
    return 'La fecha es obligatoria.';
  }

  const fechaIngresada = new Date(fecha + 'T00:00:00');
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (Number.isNaN(fechaIngresada.getTime())) {
    return 'La fecha ingresada no es válida.';
  }
  if (fechaIngresada > hoy) {
    return 'La fecha no puede ser futura.';
  }
  return '';
}

/**
 * Valida un gasto completo, ejecutando todas las validaciones individuales.
 * @param {{descripcion: string, monto: string|number, categoria: string, fecha: string}} gasto
 * @returns {{esValido: boolean, errores: Object.<string,string>}} Resultado consolidado.
 */
function validarGasto(gasto) {
  const errores = {
    descripcion: validarDescripcion(gasto.descripcion),
    monto: validarMonto(gasto.monto),
    categoria: validarCategoria(gasto.categoria),
    fecha: validarFecha(gasto.fecha)
  };

  const esValido = Object.values(errores).every((mensaje) => mensaje === '');

  return { esValido, errores };
}
