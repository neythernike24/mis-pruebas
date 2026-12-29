// La prueba de la compra del Tema 6: el recorrido más crítico de la tienda.
const { test, expect } = require('./caso');
const { LoginPage } = require('../../tema6/solucion/pages/LoginPage');
const { InventoryPage } = require('../../tema6/solucion/pages/InventoryPage');
const { CartPage } = require('../../tema6/solucion/pages/CartPage');
const { CheckoutPage } = require('../../tema6/solucion/pages/CheckoutPage');

test('compra completa de la mochila', async ({ page, usuario }) => {
  const login = new LoginPage(page);
  const catalogo = new InventoryPage(page);
  const carrito = new CartPage(page);
  const pago = new CheckoutPage(page);
  await login.abrir();
  await login.entrar(usuario, 'secret_sauce');
  await catalogo.agregarMochila();
  await catalogo.abrirCarrito();
  await carrito.irAPagar();
  await pago.completarDatos('Ana', 'Prueba', '170150');
  await expect(pago.total).toHaveText('Total: $32.39');
  await pago.finalizar();
  await expect(pago.mensajeFinal).toHaveText('Thank you for your order!');
});
