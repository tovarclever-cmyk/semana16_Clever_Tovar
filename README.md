# Gestor de Gastos

Aplicación web para registrar y categorizar gastos personales, con cálculo automático de totales por categoría y balance general.

## Problema que resuelve

Muchas personas no llevan un control claro de en qué se les va el dinero mes a mes. Esta aplicación permite registrar cada gasto con su categoría, monto y fecha, y visualizar de inmediato cuánto se ha gastado en total y por categoría, facilitando la toma de decisiones financieras.

## Funcionalidades

- Registrar un gasto (descripción, monto, categoría, fecha).
- Editar y eliminar gastos existentes.
- Listado de gastos ordenado por fecha (más reciente primero).
- Cálculo automático del total gastado.
- Cálculo automático del total por categoría.
- Validación de todos los campos del formulario.
- Filtro de gastos por categoría.

## Categorías disponibles

Alimentación, Transporte, Vivienda, Salud, Educación, Entretenimiento, Otros.

## Estructura del proyecto

```
gestor_gastos/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js           # Lógica principal: registrar, eliminar, renderizar, calcular totales
│   ├── validaciones.js  # Funciones de validación de datos de entrada
│   └── pruebas.js       # Pruebas con console.assert() para las funciones principales
└── README.md
```

## Estándares de codificación aplicados

| Estándar | Aplicación en el proyecto |
|---|---|
| HTML semántico | Uso de `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` |
| CSS responsive | Layout adaptable con CSS Grid/Flexbox y media queries |
| JavaScript modular | Código separado en 3 archivos según responsabilidad |
| Nomenclatura | camelCase para funciones y variables, PascalCase no aplica (no hay clases) |
| Buenas prácticas | DRY (funciones reutilizables como `formatearMoneda`), KISS (funciones simples de una responsabilidad), YAGNI (sin funcionalidades no solicitadas) |
| JSDoc | Todas las funciones documentadas con `@param` y `@returns` |
| Validación | Todos los campos del formulario se validan antes de guardar |
| Pruebas | `console.assert()` en `pruebas.js` para las funciones de cálculo y validación |
| Seguridad | Uso de `textContent` en vez de `innerHTML` al renderizar datos del usuario |

## Cómo ejecutar

1. Descomprimir la carpeta.
2. Abrir `index.html` en el navegador.
3. Abrir la consola (F12) para ver los resultados de las pruebas automáticas (`pruebas.js`).

## Autor

Ana Luz Huaman Peñaloza
