// Tema 7, Parte 3: prueba preparada para fallar por un problema de la PRUEBA.
// Recreada a partir del Manual Práctico (el curso no trae este archivo):
// busca el botón de la mochila con una dirección vieja; el botón sigue en pantalla.
const { test, expect } = require('@playwright/test');

test('agregar la mochila con la dirección vieja del botón', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});
