/**
 * Order Confirmation Page Object Model
 * Contains all selectors and methods for the order confirmation page
 */
class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.orderConfirmationTitle = 'h1.page-heading';
    this.successMessage = '.alert-success';
    this.orderReference = '.box';
    this.orderReferenceNumber = '.box strong';
    this.orderDetails = '#order-detail-content';
    this.backToOrdersButton = 'a[title="Back to orders"]';
    this.orderSummary = '.order-confirmation';
    this.paymentInfo = '.box';
  }

  /**
   * Check if on order confirmation page
   * @returns {Promise<boolean>} True if on confirmation page
   */
  async isOnConfirmationPage() {
    const url = this.page.url();
    return url.includes('controller=order-confirmation') || 
           url.includes('order-confirmation');
  }

  /**
   * Get confirmation page title
   * @returns {Promise<string>} Page title text
   */
  async getConfirmationTitle() {
    const title = await this.page.textContent(this.orderConfirmationTitle);
    return title;
  }

  /**
   * Get success message text
   * @returns {Promise<string>} Success message text
   */
  async getSuccessMessage() {
    const message = await this.page.textContent(this.successMessage);
    return message;
  }

  /**
   * Check if success message is visible
   * @returns {Promise<boolean>} True if success message is visible
   */
  async isSuccessMessageVisible() {
    return await this.page.isVisible(this.successMessage);
  }

  /**
   * Get order reference number
   * @returns {Promise<string>} Order reference number
   */
  async getOrderReference() {
    const reference = await this.page.textContent(this.orderReferenceNumber);
    return reference;
  }

  /**
   * Get order details text
   * @returns {Promise<string>} Order details text
   */
  async getOrderDetails() {
    const details = await this.page.textContent(this.orderDetails);
    return details;
  }

  /**
   * Click back to orders button
   */
  async clickBackToOrders() {
    await this.page.click(this.backToOrdersButton);
  }

  /**
   * Verify order confirmation contains expected text
   * @param {string} expectedText - Expected text to verify
   * @returns {Promise<boolean>} True if text is found
   */
  async verifyConfirmationContains(expectedText) {
    const pageContent = await this.page.textContent('body');
    return pageContent.includes(expectedText);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get payment information
   * @returns {Promise<string>} Payment information text
   */
  async getPaymentInfo() {
    const paymentBoxes = await this.page.locator(this.paymentInfo).all();
    if (paymentBoxes.length > 0) {
      return await paymentBoxes[0].textContent();
    }
    return null;
  }
}

module.exports = OrderConfirmationPage;

