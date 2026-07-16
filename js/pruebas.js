/**
 * pruebas.js
 * Pruebas automáticas simples con console.assert() para verificar el
 * correcto funcionamiento de las funciones principales de la aplicación.
 * Abre la consola (F12) para ver los resultados.
 */

console.log('--- Iniciando pruebas del Gestor de Gastos ---');

// Pruebas de calcularTotalGeneral
console.assert(
  calcularTotalGeneral([]) === 0,
  'FALLÓ: el total general de una lista vacía debe ser 0'
);

console.assert(
  calcularTotalGeneral([{ monto: 10 }, { monto: 20.5 }]) === 30.5,
  'FALLÓ: el total general debe sumar correctamente los montos'
);

// Pruebas de calcularTotalesPorCategoria
const totalesPrueba = calcularTotalesPorCategoria([
  { categoria: 'Transporte', monto: 10 },
  { categoria: 'Transporte', monto: 5 },
  { categoria: 'Salud', monto: 20 }
]);

console.assert(
  totalesPrueba.Transporte === 15,
  'FALLÓ: el total de Transporte debe ser 15'
);

console.assert(
  totalesPrueba.Salud === 20,
  'FALLÓ: el total de Salud debe ser 20'
);

// Pruebas de filtrarPorCategoria
const gastosPrueba = [
  { categoria: 'Vivienda', monto: 100 },
  { categoria: 'Otros', monto: 50 }
];

console.assert(
  filtrarPorCategoria(gastosPrueba, 'todas').length === 2,
  'FALLÓ: el filtro "todas" debe devolver todos los gastos'
);

console.assert(
  filtrarPorCategoria(gastosPrueba, 'Vivienda').length === 1,
  'FALLÓ: el filtro por categoría debe devolver solo los gastos de esa categoría'
);

// Pruebas de formatearMoneda
console.assert(
  formatearMoneda(12) === 'S/ 12.00',
  'FALLÓ: formatearMoneda debe mostrar dos decimales con el prefijo S/'
);

// Pruebas de validarDescripcion
console.assert(
  validarDescripcion('') !== '',
  'FALLÓ: una descripción vacía debe generar un error'
);

console.assert(
  validarDescripcion('Almuerzo') === '',
  'FALLÓ: una descripción válida no debe generar error'
);

// Pruebas de validarMonto
console.assert(
  validarMonto('0') !== '',
  'FALLÓ: un monto igual a 0 debe ser inválido'
);

console.assert(
  validarMonto('25.50') === '',
  'FALLÓ: un monto positivo válido no debe generar error'
);

console.assert(
  validarMonto('abc') !== '',
  'FALLÓ: un monto no numérico debe ser inválido'
);

// Pruebas de validarCategoria
console.assert(
  validarCategoria('') !== '',
  'FALLÓ: no seleccionar categoría debe ser inválido'
);

console.assert(
  validarCategoria('Salud') === '',
  'FALLÓ: una categoría válida no debe generar error'
);

// Pruebas de validarGasto (validación conjunta)
const resultadoValido = validarGasto({
  descripcion: 'Pasaje de bus',
  monto: '5.50',
  categoria: 'Transporte',
  fecha: '2026-01-10'
});

console.assert(
  resultadoValido.esValido === true,
  'FALLÓ: un gasto con todos los datos correctos debe ser válido'
);

const resultadoInvalido = validarGasto({
  descripcion: '',
  monto: '-5',
  categoria: '',
  fecha: ''
});

console.assert(
  resultadoInvalido.esValido === false,
  'FALLÓ: un gasto con datos incorrectos debe ser inválido'
);

console.log('--- Pruebas finalizadas ---');
