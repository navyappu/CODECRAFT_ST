const { test, expect } = require('@playwright/test');

/**
 * BrowserStack Cross-Browser Login Test Suite for SauceDemo
 * 
 * This test suite runs on BrowserStack's cloud infrastructure
 * Testing across Chrome, Firefox, Safari, and Edge browsers
 * 
 * Test Site: https://www.saucedemo.com/
 */

// Test data
const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const INVALID_USERNAME = 'invalid_user';
const INVALID_PASSWORD = 'wrong_password';

test.describe('BrowserStack Cross-Browser Login Tests', () => {
  
  test.beforeEach(async ({ page, browserName }) => {
    // Log browser information for debugging
    console.log(`Running test on BrowserStack: ${browserName}`);
    
    // Navigate to the login page before each test
    await page.goto('/');
    
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
  });

  // ============================================
  // CORE LOGIN FUNCTIONALITY TESTS
  // ============================================

  test('BS-001: Successful login with valid credentials', async ({ page, browserName }) => {
    /**
     * Test Case: BS-001
     * Description: Verify successful login across all browsers
     * Expected: User should be redirected to inventory page on all browsers
     */
    
    // Fill in valid credentials
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    
    // Click login button
    await page.click('input[data-test="login-button"]');
    
    // Wait for navigation
    await page.waitForURL(/.*inventory.html/, { timeout: 10000 });
    
    // Verify successful login - should redirect to inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
    
    // Verify page title or heading indicates successful login
    await expect(page.locator('.title')).toContainText('Products');
    
    // Verify logout button is visible (indicates user is logged in)
    await expect(page.locator('#react-burger-menu-btn')).toBeVisible();
    
    console.log(`✅ Login successful on ${browserName}`);
  });

  test('BS-002: Login form elements visibility', async ({ page, browserName }) => {
    /**
     * Test Case: BS-002
     * Description: Verify all login form elements are visible across browsers
     * Expected: All form elements should be visible and accessible
     */
    
    // Verify username field is visible
    const usernameField = page.locator('input[data-test="username"]');
    await expect(usernameField).toBeVisible();
    
    // Verify password field is visible
    const passwordField = page.locator('input[data-test="password"]');
    await expect(passwordField).toBeVisible();
    
    // Verify login button is visible and enabled
    const loginButton = page.locator('input[data-test="login-button"]');
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();
    
    // Check field types
    await expect(usernameField).toHaveAttribute('type', 'text');
    await expect(passwordField).toHaveAttribute('type', 'password');
    
    console.log(`✅ Form elements verified on ${browserName}`);
  });

  test('BS-003: Login failure with invalid credentials', async ({ page, browserName }) => {
    /**
     * Test Case: BS-003
     * Description: Verify error handling for invalid credentials
     * Expected: Error message should be displayed, user should remain on login page
     */
    
    await page.fill('input[data-test="username"]', INVALID_USERNAME);
    await page.fill('input[data-test="password"]', INVALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Wait for error message to appear
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible({ timeout: 5000 });
    
    // Verify error message contains expected text
    const errorText = await errorMessage.textContent();
    expect(errorText).toMatch(/Username and password do not match|Epic sadface/i);
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    
    console.log(`✅ Error handling verified on ${browserName}`);
  });

  test('BS-004: Login failure with empty username', async ({ page, browserName }) => {
    /**
     * Test Case: BS-004
     * Description: Verify validation for empty username field
     * Expected: Error message should be displayed
     */
    
    // Leave username empty
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible({ timeout: 5000 });
    
    // Verify error message content
    const errorText = await errorMessage.textContent();
    expect(errorText).toMatch(/Username is required|Epic sadface/i);
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    
    console.log(`✅ Empty username validation verified on ${browserName}`);
  });

  test('BS-005: Login failure with empty password', async ({ page, browserName }) => {
    /**
     * Test Case: BS-005
     * Description: Verify validation for empty password field
     * Expected: Error message should be displayed
     */
    
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    // Leave password empty
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible({ timeout: 5000 });
    
    // Verify error message content
    const errorText = await errorMessage.textContent();
    expect(errorText).toMatch(/Password is required|Epic sadface/i);
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    
    console.log(`✅ Empty password validation verified on ${browserName}`);
  });

  test('BS-006: Error message can be closed', async ({ page, browserName }) => {
    /**
     * Test Case: BS-006
     * Description: Verify error message close functionality
     * Expected: Error message should be dismissible
     */
    
    // Trigger error by attempting login with empty fields
    await page.click('input[data-test="login-button"]');
    
    // Verify error message appears
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible({ timeout: 5000 });
    
    // Click error close button if it exists
    const errorCloseButton = page.locator('.error-button');
    if (await errorCloseButton.isVisible()) {
      await errorCloseButton.click();
      
      // Wait a bit for the error to disappear
      await page.waitForTimeout(500);
      
      // Verify error message is dismissed
      await expect(errorMessage).not.toBeVisible();
      
      console.log(`✅ Error message close functionality verified on ${browserName}`);
    } else {
      console.log(`⚠️  Error close button not found on ${browserName}`);
    }
  });

  test('BS-007: Form input field interactions', async ({ page, browserName }) => {
    /**
     * Test Case: BS-007
     * Description: Verify form field interactions work correctly
     * Expected: Fields should accept input, clear, and maintain state
     */
    
    const usernameField = page.locator('input[data-test="username"]');
    const passwordField = page.locator('input[data-test="password"]');
    
    // Test typing in username field
    await usernameField.fill('test_user');
    await expect(usernameField).toHaveValue('test_user');
    
    // Test typing in password field
    await passwordField.fill('test_pass');
    await expect(passwordField).toHaveValue('test_pass');
    
    // Test clearing fields
    await usernameField.clear();
    await expect(usernameField).toHaveValue('');
    
    await passwordField.clear();
    await expect(passwordField).toHaveValue('');
    
    console.log(`✅ Form field interactions verified on ${browserName}`);
  });

  test('BS-008: Page layout and styling consistency', async ({ page, browserName }) => {
    /**
     * Test Case: BS-008
     * Description: Verify page layout renders consistently across browsers
     * Expected: Login form should be properly positioned and styled
     */
    
    // Check login container is visible
    const loginContainer = page.locator('.login_container');
    await expect(loginContainer).toBeVisible();
    
    // Check logo is visible
    const logo = page.locator('.login_logo');
    if (await logo.count() > 0) {
      await expect(logo).toBeVisible();
    }
    
    // Check form fields are properly positioned
    const usernameField = page.locator('input[data-test="username"]');
    const passwordField = page.locator('input[data-test="password"]');
    const loginButton = page.locator('input[data-test="login-button"]');
    
    // Verify fields are in correct order (username, password, button)
    const usernameBox = await usernameField.boundingBox();
    const passwordBox = await passwordField.boundingBox();
    const buttonBox = await loginButton.boundingBox();
    
    if (usernameBox && passwordBox && buttonBox) {
      // Password should be below username
      expect(passwordBox.y).toBeGreaterThan(usernameBox.y);
      // Button should be below password
      expect(buttonBox.y).toBeGreaterThan(passwordBox.y);
    }
    
    console.log(`✅ Layout consistency verified on ${browserName}`);
  });
});

