const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test('agregar la mochila deja un producto en el carrito', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await inventory.agregarMochila();
  await expect(inventory.contadorCarrito).toHaveText('1');
  await inventory.abrirCarrito();
  await expect(page).toHaveURL(/cart/);
  await expect(cart.nombreProducto).toHaveText('Sauce Labs Backpack');
});
