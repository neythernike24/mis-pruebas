class OverviewPage {
  constructor(page) {
    this.page = page;
    this.total = page.locator('[data-test="total-label"]');
    this.botonFinalizar = page.locator('[data-test="finish"]');
    this.mensajeConfirmacion = page.locator('[data-test="complete-header"]');
  }

  async finalizarCompra() {
    await this.botonFinalizar.click();
  }
}

module.exports = { OverviewPage };
