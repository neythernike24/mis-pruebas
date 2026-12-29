// La prueba de humo del Tema 1: la tienda abre.
const { test, expect } = require('./caso');

test('la tienda de demostración abre y muestra el inicio de sesión', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});
