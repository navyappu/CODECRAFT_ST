/**
 * Inventory Page Object Model
 * Contains all selectors and methods for the SauceDemo inventory/products page
 */
class InventoryPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.productsTitle = '.title';
    this.menuButton = '#react-burger-menu-btn';
    this.shoppingCart = '.shopping_cart_link';
    this.productItems = '.inventory_item';
    this.sortDropdown = '[data-test="product_sort_container"]';
  }

  /**
   * Check if user is on the inventory page
   * @returns {Promise<boolean>} True if on inventory page
   */
  async isOnInventoryPage() {
    const url = this.page.url();
    return url.includes('inventory.html');
  }

  /**
   * Get products title text
   * @returns {Promise<string>} Products title text
   */
  async getProductsTitle() {
    return await this.page.textContent(this.productsTitle);
  }

  /**
   * Check if products title contains text
   * @param {string} text - Text to check for
   * @returns {Promise<boolean>} True if title contains text
   */
  async isProductsTitleVisible(text = 'Products') {
    const title = await this.getProductsTitle();
    return title.includes(text);
  }

  /**
   * Check if menu button is visible
   * @returns {Promise<boolean>} True if menu button is visible
   */
  async isMenuButtonVisible() {
    return await this.page.isVisible(this.menuButton);
  }

  /**
   * Click menu button
   */
  async clickMenuButton() {
    await this.page.click(this.menuButton);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get number of products displayed
   * @returns {Promise<number>} Number of products
   */
  async getProductCount() {
    const products = await this.page.locator(this.productItems).all();
    return products.length;
  }
}

module.exports = InventoryPage;

