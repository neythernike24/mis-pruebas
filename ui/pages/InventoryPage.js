class InventoryPage {
  constructor(page) {
    this.page = page;
    this.botonMochila = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.carrito = page.locator('[data-test="shopping-cart-link"]');
    this.contadorCarrito = page.locator('[data-test="shopping-cart-badge"]');
  }

  async agregarMochila() {
    await this.botonMochila.click();
  }

  async abrirCarrito() {
    await this.carrito.click();
  }
}

module.exports = { InventoryPage };
