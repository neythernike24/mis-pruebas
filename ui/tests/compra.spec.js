const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OverviewPage } = require('../pages/OverviewPage');

test('compra completa de la mochila', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const overview = new OverviewPage(page);

  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await inventory.agregarMochila();
  await inventory.abrirCarrito();
  await cart.continuarCompra();
  await checkout.completarDatos('Ana', 'Prueba', '170150');
  await checkout.continuar();
  await expect(overview.total).toHaveText('Total: $32.39');
  await overview.finalizarCompra();
  await expect(overview.mensajeConfirmacion).toHaveText('Thank you for your order!');
});
