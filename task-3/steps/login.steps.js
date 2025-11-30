const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

// ============================================
// GIVEN Steps - Preconditions
// ============================================

Given('I am on the login page', async function() {
  await this.loginPage.goto();
  const isVisible = await this.loginPage.isLoginFormVisible();
  assert.strictEqual(isVisible, true, 'Login form should be visible');
});

// ============================================
// WHEN Steps - Actions
// ============================================

When('I enter username {string}', async function(username) {
  await this.loginPage.enterUsername(username);
  // Store username for later use (e.g., for timeout handling)
  this.currentUsername = username;
});

When('I enter password {string}', async function(password) {
  await this.loginPage.enterPassword(password);
});

When('I click the login button', async function() {
  // For performance_glitch_user, the login takes longer, so we use a longer timeout
  const isPerformanceGlitch = this.currentUsername === 'performance_glitch_user';
  
  if (isPerformanceGlitch) {
    // Use extended timeout for performance glitch user (known to have delays)
    await this.loginPage.clickLogin({ timeout: 20000 });
  } else {
    await this.loginPage.clickLogin();
  }
});

When('I close the error message', async function() {
  await this.loginPage.closeErrorMessage();
});

// ============================================
// THEN Steps - Assertions
// ============================================

Then('I should be redirected to the inventory page', async function() {
  // Wait for navigation with longer timeout for performance_glitch_user
  try {
    await this.page.waitForURL(/.*inventory.html/, { timeout: 15000 });
  } catch (e) {
    // If timeout, check current URL anyway
  }
  const url = await this.inventoryPage.getCurrentUrl();
  assert.ok(url.includes('inventory.html'), `URL should contain 'inventory.html', but got: ${url}`);
  const isOnPage = await this.inventoryPage.isOnInventoryPage();
  assert.strictEqual(isOnPage, true, 'Should be on inventory page');
});

Then('I should see the {string} title', async function(titleText) {
  const isVisible = await this.inventoryPage.isProductsTitleVisible(titleText);
  assert.strictEqual(isVisible, true, `Products title should be visible with text: ${titleText}`);
  
  const title = await this.inventoryPage.getProductsTitle();
  assert.ok(title.includes(titleText), `Title should contain '${titleText}', but got: ${title}`);
});

Then('the menu button should be visible', async function() {
  const isVisible = await this.inventoryPage.isMenuButtonVisible();
  assert.strictEqual(isVisible, true, 'Menu button should be visible');
});

Then('I should see an error message', async function() {
  const isVisible = await this.loginPage.isErrorMessageVisible();
  assert.strictEqual(isVisible, true, 'Error message should be visible');
});

Then('I should remain on the login page', async function() {
  const url = await this.loginPage.getCurrentUrl();
  assert.strictEqual(url, 'https://www.saucedemo.com/', `Should remain on login page, but URL is: ${url}`);
  
  const isVisible = await this.loginPage.isLoginFormVisible();
  assert.strictEqual(isVisible, true, 'Login form should be visible');
});

Then('the error message should contain {string}', async function(expectedText) {
  const errorMessage = await this.loginPage.getErrorMessage();
  assert.ok(errorMessage.includes(expectedText), `Error message should contain '${expectedText}', but got: ${errorMessage}`);
});

Then('the error message should not be visible', async function() {
  const isVisible = await this.loginPage.isErrorMessageVisible();
  assert.strictEqual(isVisible, false, 'Error message should not be visible');
});

Then('the username field should be visible', async function() {
  const isVisible = await this.page.isVisible(this.loginPage.usernameInput);
  assert.strictEqual(isVisible, true, 'Username field should be visible');
});

Then('the password field should be visible', async function() {
  const isVisible = await this.page.isVisible(this.loginPage.passwordInput);
  assert.strictEqual(isVisible, true, 'Password field should be visible');
});

Then('the login button should be visible', async function() {
  const isVisible = await this.page.isVisible(this.loginPage.loginButton);
  assert.strictEqual(isVisible, true, 'Login button should be visible');
});

Then('the login button should be enabled', async function() {
  const isEnabled = await this.page.isEnabled(this.loginPage.loginButton);
  assert.strictEqual(isEnabled, true, 'Login button should be enabled');
});

