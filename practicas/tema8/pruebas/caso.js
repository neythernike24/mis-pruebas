// Las pruebas del caso reciben «usuario»: el usuario con el que se entra a la tienda.
// Su valor cambia según la versión y se define en caso.config.js.
const { test: base, expect } = require('@playwright/test');

const test = base.extend({
  usuario: ['standard_user', { option: true }],
});

module.exports = { test, expect };
