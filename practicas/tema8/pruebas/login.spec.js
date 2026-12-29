// Las dos pruebas de inicio de sesión del Tema 6. La primera entra con el usuario de la versión que se revisa.
const { test, expect } = require('./caso');
const { LoginPage } = require('../../tema6/solucion/pages/LoginPage');

test('un usuario válido entra y ve el catálogo', async ({ page, usuario }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar(usuario, 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

test('un usuario bloqueado ve el mensaje de error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar('locked_out_user', 'secret_sauce');
  await expect(login.mensajeError)
    .toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).not.toHaveURL(/inventory/);
});
