/**
 * Checkout Page Object Model
 * Contains all selectors and methods for the checkout process
 */
class CheckoutPage {
  constructor(page) {
    this.page = page;
    
    // Selectors - Address Step
    this.addressStep = '#address_delivery';
    this.addressStepTitle = 'h3.step_current';
    this.proceedToShippingButton = 'button[name="processAddress"]';
    this.addressDelivery = '#address_delivery';
    this.addressBilling = '#address_invoice';
    
    // Selectors - Shipping Step
    this.shippingStep = '#form';
    this.termsCheckbox = '#cgv';
    this.proceedToPaymentButton = 'button[name="processCarrier"]';
    this.shippingOptions = 'input[name="delivery_option"]';
    
    // Selectors - Payment Step
    this.paymentStep = '#payment';
    this.payByBankWireButton = 'a.bankwire';
    this.payByCheckButton = 'a.cheque';
    this.confirmOrderButton = '#cart_navigation button[type="submit"]';
    
    // Selectors - Form Validation
    this.errorMessages = '.alert-danger li';
    this.requiredFieldErrors = '.required';
    this.formErrors = '.form-error';
    
    // Selectors - Order Summary
    this.orderSummary = '#order-detail-content';
    this.productSummary = '.cart_item';
    this.totalPrice = '.total_price';
  }

  /**
   * Check if on address step
   * @returns {Promise<boolean>} True if on address step
   */
  async isOnAddressStep() {
    const url = this.page.url();
    return url.includes('controller=order&step=1') || url.includes('controller=order');
  }

  /**
   * Check if on shipping step
   * @returns {Promise<boolean>} True if on shipping step
   */
  async isOnShippingStep() {
    const url = this.page.url();
    return url.includes('step=2');
  }

  /**
   * Check if on payment step
   * @returns {Promise<boolean>} True if on payment step
   */
  async isOnPaymentStep() {
    const url = this.page.url();
    return url.includes('step=3');
  }

  /**
   * Proceed from address step to shipping
   */
  async proceedFromAddressToShipping() {
    await this.page.waitForSelector(this.proceedToShippingButton, { state: 'visible' });
    await this.page.click(this.proceedToShippingButton);
    // Wait for navigation to shipping step
    await this.page.waitForURL(/.*step=2.*/, { timeout: 10000 });
  }

  /**
   * Accept terms and conditions
   */
  async acceptTermsAndConditions() {
    if (!(await this.page.isChecked(this.termsCheckbox))) {
      await this.page.check(this.termsCheckbox);
    }
  }

  /**
   * Proceed from shipping step to payment
   */
  async proceedFromShippingToPayment() {
    // First accept terms if not already accepted
    await this.acceptTermsAndConditions();
    
    await this.page.waitForSelector(this.proceedToPaymentButton, { state: 'visible' });
    await this.page.click(this.proceedToPaymentButton);
    // Wait for navigation to payment step
    await this.page.waitForURL(/.*step=3.*/, { timeout: 10000 });
  }

  /**
   * Select payment method by bank wire
   */
  async selectBankWirePayment() {
    await this.page.waitForSelector(this.payByBankWireButton, { state: 'visible' });
    await this.page.click(this.payByBankWireButton);
  }

  /**
   * Select payment method by check
   */
  async selectCheckPayment() {
    await this.page.waitForSelector(this.payByCheckButton, { state: 'visible' });
    await this.page.click(this.payByCheckButton);
  }

  /**
   * Confirm order
   */
  async confirmOrder() {
    await this.page.waitForSelector(this.confirmOrderButton, { state: 'visible' });
    await this.page.click(this.confirmOrderButton);
  }

  /**
   * Try to proceed without accepting terms (should show validation error)
   */
  async tryProceedWithoutTerms() {
    // Uncheck terms if checked
    if (await this.page.isChecked(this.termsCheckbox)) {
      await this.page.uncheck(this.termsCheckbox);
    }
    await this.page.click(this.proceedToPaymentButton);
  }

  /**
   * Get validation error messages
   * @returns {Promise<Array<string>>} Array of error messages
   */
  async getValidationErrors() {
    const errors = await this.page.locator(this.errorMessages).allTextContents();
    return errors;
  }

  /**
   * Check if validation error is visible
   * @returns {Promise<boolean>} True if error is visible
   */
  async isValidationErrorVisible() {
    const errorCount = await this.page.locator(this.errorMessages).count();
    return errorCount > 0;
  }

  /**
   * Get current step title
   * @returns {Promise<string>} Step title text
   */
  async getCurrentStepTitle() {
    const title = await this.page.locator(this.addressStepTitle).first();
    if (await title.isVisible()) {
      return await title.textContent();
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

  /**
   * Get order summary products
   * @returns {Promise<Array<string>>} Array of product names in summary
   */
  async getOrderSummaryProducts() {
    const products = await this.page.locator(this.productSummary).all();
    const productNames = [];
    for (const product of products) {
      const name = await product.locator('.product-name').textContent();
      if (name) productNames.push(name.trim());
    }
    return productNames;
  }

  /**
   * Get total price from order summary
   * @returns {Promise<string>} Total price text
   */
  async getOrderTotalPrice() {
    const total = await this.page.locator(this.totalPrice).last();
    return await total.textContent();
  }
}

module.exports = CheckoutPage;

