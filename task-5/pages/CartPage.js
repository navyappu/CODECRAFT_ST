/**
 * Cart Page Object Model
 * Contains all selectors and methods for the shopping cart page
 */
class CartPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.cartTitle = 'h1#cart_title';
    this.cartItems = '.cart_item';
    this.productName = '.product-name a';
    this.productPrice = '.cart_unit .price';
    this.productQuantity = '.cart_quantity input';
    this.deleteButton = '.cart_quantity_delete';
    this.proceedToCheckoutButton = 'a[title="Proceed to checkout"]';
    this.continueShoppingButton = 'a[title="Continue shopping"]';
    this.emptyCartMessage = '.alert-warning';
    this.totalPrice = '.cart_total_price';
    this.cartSummary = '#cart_summary';
  }

  /**
   * Navigate to cart page
   */
  async goto() {
    await this.page.goto('http://www.automationpractice.pl/index.php?controller=order');
  }

  /**
   * Check if on cart page
   * @returns {Promise<boolean>} True if on cart page
   */
  async isOnCartPage() {
    const url = this.page.url();
    return url.includes('controller=order');
  }

  /**
   * Get cart title text
   * @returns {Promise<string>} Cart title text
   */
  async getCartTitle() {
    return await this.page.textContent(this.cartTitle);
  }

  /**
   * Get number of items in cart
   * @returns {Promise<number>} Number of items
   */
  async getCartItemCount() {
    const items = await this.page.locator(this.cartItems).all();
    return items.length;
  }

  /**
   * Get product names in cart
   * @returns {Promise<Array<string>>} Array of product names
   */
  async getProductNames() {
    const names = await this.page.locator(this.productName).allTextContents();
    return names;
  }

  /**
   * Click proceed to checkout button
   */
  async proceedToCheckout() {
    await this.page.waitForSelector(this.proceedToCheckoutButton, { state: 'visible' });
    await this.page.click(this.proceedToCheckoutButton);
  }

  /**
   * Click continue shopping button
   */
  async continueShopping() {
    await this.page.click(this.continueShoppingButton);
  }

  /**
   * Delete item from cart by index
   * @param {number} index - Index of item to delete (0-based)
   */
  async deleteItem(index) {
    const deleteButtons = await this.page.locator(this.deleteButton).all();
    if (deleteButtons[index]) {
      await deleteButtons[index].click();
      // Wait for item to be removed
      await this.page.waitForTimeout(1000);
    }
  }

  /**
   * Update quantity of item
   * @param {number} index - Index of item (0-based)
   * @param {string} quantity - New quantity
   */
  async updateQuantity(index, quantity) {
    const quantityInputs = await this.page.locator(this.productQuantity).all();
    if (quantityInputs[index]) {
      await quantityInputs[index].fill(quantity);
      await quantityInputs[index].press('Enter');
      await this.page.waitForTimeout(1000);
    }
  }

  /**
   * Check if cart is empty
   * @returns {Promise<boolean>} True if cart is empty
   */
  async isCartEmpty() {
    const itemCount = await this.getCartItemCount();
    return itemCount === 0;
  }

  /**
   * Get total price
   * @returns {Promise<string>} Total price text
   */
  async getTotalPrice() {
    const totalPrices = await this.page.locator(this.totalPrice).all();
    if (totalPrices.length > 0) {
      return await totalPrices[totalPrices.length - 1].textContent();
    }
    return null;
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = CartPage;

