class LoginPage {
  constructor(page) {
    this.page = page;
    this.usuario = page.getByPlaceholder('Username');
    this.clave = page.getByPlaceholder('Password');
    this.botonEntrar = page.getByRole('button', { name: 'Login' });
    this.mensajeError = page.locator('[data-test="error"]');
  }

  async abrir() { await this.page.goto('/'); }

  async entrar(usuario, clave) {
    await this.usuario.fill(usuario);
    await this.clave.fill(clave);
    await this.botonEntrar.click();
  }
}

module.exports = { LoginPage };