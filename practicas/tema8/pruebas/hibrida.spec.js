// La prueba híbrida del Tema 6: sesión y carrito preparados por detrás, verificación en pantalla.
const { test, expect } = require('./caso');
const { CartPage } = require('../../tema6/solucion/pages/CartPage');

test('el carrito preparado por detrás se ve en pantalla', async ({ page, context, usuario }) => {
  // 1. La cocina: sesión y carrito, sin pantalla
  await context.addCookies([{ name: 'session-username',
    value: usuario, url: 'https://www.saucedemo.com' }]);
  await page.addInitScript(() =>
    localStorage.setItem('cart-contents', '[4,0]'));
  // 2. La pantalla: lo que ve el cliente
  await page.goto('/cart.html');
  const carrito = new CartPage(page);
  await expect(carrito.productos).toHaveText(
    ['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
});
