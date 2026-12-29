// La prueba del carrito del Tema 6, sobre la versión que se revisa.
const { test, expect } = require('./caso');
const { LoginPage } = require('../../tema6/solucion/pages/LoginPage');
const { InventoryPage } = require('../../tema6/solucion/pages/InventoryPage');
const { CartPage } = require('../../tema6/solucion/pages/CartPage');

test('agregar la mochila deja un producto en el carrito', async ({ page, usuario }) => {
  const login = new LoginPage(page);
  const catalogo = new InventoryPage(page);
  const carrito = new CartPage(page);
  await login.abrir();
  await login.entrar(usuario, 'secret_sauce');
  await catalogo.agregarMochila();
  await expect(catalogo.contadorCarrito).toHaveText('1');
  await catalogo.abrirCarrito();
  await expect(page).toHaveURL(/cart/);
  await expect(carrito.productos).toHaveText('Sauce Labs Backpack');
});
