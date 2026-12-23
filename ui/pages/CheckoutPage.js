class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.nombre = page.locator('[data-test="firstName"]');
    this.apellido = page.locator('[data-test="lastName"]');
    this.codigoPostal = page.locator('[data-test="postalCode"]');
    this.botonContinuar = page.locator('[data-test="continue"]');
  }

  async completarDatos(nombre, apellido, codigoPostal) {
    await this.nombre.fill(nombre);
    await this.apellido.fill(apellido);
    await this.codigoPostal.fill(codigoPostal);
  }

  async continuar() {
    await this.botonContinuar.click();
  }
}

module.exports = { CheckoutPage };
