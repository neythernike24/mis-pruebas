// Tema 6, Parte 1: la prueba del carrito con un localizador roto.
// Recreado a partir del Manual Práctico (el zip del curso no trae este archivo):
// simula que la tienda cambió la dirección del botón de la mochila.
const { test, expect } = require('@playwright/test');

test('agregar la mochila deja un producto en el carrito', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
});
