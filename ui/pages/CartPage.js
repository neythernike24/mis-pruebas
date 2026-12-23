class CartPage {
  constructor(page) {
    this.page = page;
    // Busca solo dentro de la lista del carrito: sin el acotado, el nombre
    // también encuentra los 6 productos del catálogo y la prueba falla al azar.
    this.nombreProducto = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
    this.botonCheckout = page.locator('[data-test="checkout"]');
  }

  async continuarCompra() {
    await this.botonCheckout.click();
  }
}

module.exports = { CartPage };
