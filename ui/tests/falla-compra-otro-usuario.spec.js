// Tema 7, Parte 3: prueba preparada para fallar por un defecto de la APLICACIÓN.
// Recreada a partir del Manual Práctico (el curso no trae este archivo):
// con problem_user, la tienda dice "Last Name is required" aunque la prueba escribió el apellido.
const { test, expect } = require('@playwright/test');

test('compra completa con otro usuario (problem_user)', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('problem_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Ana');
  await page.locator('[data-test="lastName"]').fill('Prueba');
  await page.locator('[data-test="postalCode"]').fill('170150');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});
