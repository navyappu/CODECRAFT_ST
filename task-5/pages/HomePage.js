/**
 * Home Page Object Model
 * Contains all selectors and methods for the Automation Practice home page
 */
class HomePage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.signInLink = 'a.login';
    this.productItems = '.product-container, .product_list > li';
    this.productName = '.product-name';
    this.addToCartButton = 'a[title="Add to cart"]';
    this.productList = '.product_list';
    this.addToCartButtonByProduct = (productName) => 
      `//div[contains(@class, 'product-container')]//a[contains(@title, '${productName}')]//ancestor::div[contains(@class, 'product-container')]//a[contains(@title, 'Add to cart')]`;
    this.cartLink = 'a[title="View my shopping cart"]';
    this.cartQuantity = '.ajax_cart_quantity';
    this.proceedToCheckoutButton = 'a[title="Proceed to checkout"]';
    this.continueShoppingButton = 'span[title="Continue shopping"]';
    this.productAddedModal = '#layer_cart';
    this.productAddedModalTitle = '.layer_cart_product h2';
    this.closeModalButton = '.cross';
  }

  /**
   * Navigate to the home page
   */
  async goto() {
    await this.page.goto('http://www.automationpractice.pl/index.php');
  }

  /**
   * Navigate to Women category (where products are available)
   */
  async gotoWomenCategory() {
    await this.page.goto('http://www.automationpractice.pl/index.php?id_category=3&controller=category');
  }

  /**
   * Click on Sign In link
   */
  async clickSignIn() {
    await this.page.click(this.signInLink);
  }

  /**
   * Add product to cart by product name
   * @param {string} productName - Name of the product to add
   */
  async addProductToCart(productName) {
    // Hover over the product first
    const productContainer = this.page.locator(this.productItems).filter({ hasText: productName }).first();
    await productContainer.hover();
    
    // Click add to cart button
    const addToCartBtn = productContainer.locator(this.addToCartButton);
    await addToCartBtn.click();
    
    // Wait for modal to appear
    await this.page.waitForSelector(this.productAddedModal, { state: 'visible' });
  }

  /**
   * Add first available product to cart
   */
  async addFirstProductToCart() {
    // Navigate to category page where products are more reliably available
    await this.gotoWomenCategory();
    
    // Wait for products to load
    await this.page.waitForSelector('.product_list li, .product-container', { state: 'attached', timeout: 15000 });
    await this.page.waitForTimeout(1000); // Wait for page to stabilize
    
    // Find a product that's in stock by checking for "Add to cart" availability
    const allProducts = this.page.locator('.product_list > li, .product-container');
    const productCount = await allProducts.count();
    
    let productContainer = null;
    let productHref = null;
    
    // Try to find a product that has "Add to cart" option (not out of stock)
    for (let i = 0; i < Math.min(productCount, 15); i++) {
      const product = allProducts.nth(i);
      await product.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(300);
      
      // Check if product shows "Out of stock"
      const productText = await product.textContent().catch(() => '');
      if (productText.includes('Out of stock') || productText.includes('out of stock')) {
        continue;
      }
      
      // Try hovering to see if add to cart button appears
      try {
        await product.hover({ timeout: 2000 });
        await this.page.waitForTimeout(500);
        
        const addToCartBtn = product.locator('a[title="Add to cart"]');
        const isVisible = await addToCartBtn.isVisible({ timeout: 1000 }).catch(() => false);
        
        if (isVisible) {
          // This product is available - use it
          productContainer = product;
          await addToCartBtn.click();
          await this.page.waitForSelector(this.productAddedModal, { state: 'visible', timeout: 10000 });
          return;
        }
      } catch (e) {
        // Continue to next product
      }
      
      // If hover didn't work, try navigating to product page
      const link = product.locator('a.product-name, h5 a, .product-name a').first();
      const href = await link.getAttribute('href').catch(() => null);
      if (href && !productHref) {
        productHref = href;
        productContainer = product;
      }
    }
    
    // If we found a product link, navigate to it
    if (!productHref && productContainer) {
      const productLink = productContainer.locator('a.product-name, h5 a').first();
      productHref = await productLink.getAttribute('href').catch(() => null);
    }
    
    if (productHref) {
      await this.page.goto(productHref, { waitUntil: 'domcontentloaded', timeout: 30000 });
      
      // Wait for product page
      await this.page.waitForSelector('#product, #center_column', { state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(1000);
      
      // Select color if available
      const colorOption = this.page.locator('#color_to_pick_list li a').first();
      const colorVisible = await colorOption.isVisible({ timeout: 2000 }).catch(() => false);
      if (colorVisible) {
        await colorOption.click();
        await this.page.waitForTimeout(500);
      }
      
      // Try to submit the add to cart form
      const addToCartForm = this.page.locator('form#add_to_cart, form[action*="add"]').first();
      const formExists = await addToCartForm.count() > 0;
      
      if (formExists) {
        // Submit the form
        await addToCartForm.evaluate((form) => form.submit());
        await this.page.waitForTimeout(2000);
      } else {
        // Fallback: Click the button
        const submitBtn = this.page.locator('button[name="Submit"], button.exclusive, #add_to_cart button').first();
        const btnVisible = await submitBtn.isVisible({ timeout: 2000 }).catch(() => false);
        
        if (btnVisible) {
          await submitBtn.click({ timeout: 5000 });
        } else {
          // Use JavaScript to trigger click event properly
          await submitBtn.evaluate((btn) => {
            if (btn && btn.form) {
              // If button has a form, submit it
              btn.form.submit();
            } else if (btn) {
              // Otherwise trigger click event
              btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
            }
          });
          await this.page.waitForTimeout(2000);
        }
      }
      
      // Wait for modal or check if product was added
      try {
        await this.page.waitForSelector(this.productAddedModal, { state: 'visible', timeout: 8000 });
      } catch (e) {
        // Check if cart was updated
        await this.page.waitForTimeout(3000);
        const cartQuantity = await this.getCartQuantity();
        if (cartQuantity && cartQuantity !== '0') {
          // Product was added
          return;
        }
        // Check for error messages
        const errorMsg = await this.page.locator('.alert-danger, .fancybox-error').textContent().catch(() => null);
        if (errorMsg) {
          throw new Error(`Failed to add product: ${errorMsg}`);
        }
        throw new Error('Product was not added to cart');
      }
    } else {
      throw new Error('Could not find product link to add to cart');
    }
  }

  /**
   * Get cart quantity
   * @returns {Promise<string>} Cart quantity text
   */
  async getCartQuantity() {
    const quantity = await this.page.textContent(this.cartQuantity);
    return quantity || '0';
  }

  /**
   * Click proceed to checkout from modal
   */
  async proceedToCheckoutFromModal() {
    await this.page.waitForSelector(this.proceedToCheckoutButton, { state: 'visible' });
    await this.page.click(this.proceedToCheckoutButton);
  }

  /**
   * Click continue shopping from modal
   */
  async continueShoppingFromModal() {
    await this.page.waitForSelector(this.continueShoppingButton, { state: 'visible' });
    await this.page.click(this.continueShoppingButton);
  }

  /**
   * Close product added modal
   */
  async closeModal() {
    if (await this.page.isVisible(this.closeModalButton)) {
      await this.page.click(this.closeModalButton);
    }
  }

  /**
   * Check if product added modal is visible
   * @returns {Promise<boolean>} True if modal is visible
   */
  async isProductAddedModalVisible() {
    return await this.page.isVisible(this.productAddedModal);
  }

  /**
   * Get product added modal message
   * @returns {Promise<string>} Modal message text
   */
  async getProductAddedMessage() {
    return await this.page.textContent(this.productAddedModalTitle);
  }

  /**
   * Click on cart link
   */
  async clickCart() {
    await this.page.click(this.cartLink);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = HomePage;

