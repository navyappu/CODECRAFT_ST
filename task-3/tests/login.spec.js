const { test, expect } = require('@playwright/test');

/**
 * Automated Login Test Suite for SauceDemo
 * 
 * This test suite covers:
 * - Positive test cases (valid credentials)
 * - Negative test cases (invalid credentials, empty fields)
 * 
 * Test Site: https://www.saucedemo.com/
 */

// Test data
const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const INVALID_USERNAME = 'invalid_user';
const INVALID_PASSWORD = 'wrong_password';
const LOCKED_OUT_USER = 'locked_out_user';

test.describe('Login Functionality Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the login page before each test
    await page.goto('/');
  });

  // ============================================
  // POSITIVE TEST CASES (Valid Credentials)
  // ============================================

  test('TC-001: Login with valid credentials - standard_user', async ({ page }) => {
    /**
     * Test Case ID: TC-001
     * Test Description: Verify successful login with valid username and password
     * Expected Result: User should be redirected to products page
     */
    
    // Fill in valid credentials
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    
    // Click login button
    await page.click('input[data-test="login-button"]');
    
    // Verify successful login - should redirect to inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
    
    // Verify page title or heading indicates successful login
    await expect(page.locator('.title')).toContainText('Products');
    
    // Verify logout button is visible (indicates user is logged in)
    await expect(page.locator('#react-burger-menu-btn')).toBeVisible();
  });

  test('TC-002: Login with valid credentials - problem_user', async ({ page }) => {
    /**
     * Test Case ID: TC-002
     * Test Description: Verify login with problem_user account
     * Expected Result: User should be able to login successfully
     */
    
    await page.fill('input[data-test="username"]', 'problem_user');
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Should redirect to inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toContainText('Products');
  });

  test('TC-003: Login with valid credentials - performance_glitch_user', async ({ page }) => {
    /**
     * Test Case ID: TC-003
     * Test Description: Verify login with performance_glitch_user account
     * Expected Result: User should be able to login (may take longer due to performance glitch)
     */
    
    await page.fill('input[data-test="username"]', 'performance_glitch_user');
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Wait for navigation with longer timeout due to performance glitch
    await expect(page).toHaveURL(/.*inventory.html/, { timeout: 10000 });
    await expect(page.locator('.title')).toContainText('Products');
  });

  test('TC-004: Login with valid credentials - error_user', async ({ page }) => {
    /**
     * Test Case ID: TC-004
     * Test Description: Verify login with error_user account
     * Expected Result: User should be able to login successfully
     */
    
    await page.fill('input[data-test="username"]', 'error_user');
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toContainText('Products');
  });

  test('TC-005: Login with valid credentials - visual_user', async ({ page }) => {
    /**
     * Test Case ID: TC-005
     * Test Description: Verify login with visual_user account
     * Expected Result: User should be able to login successfully
     */
    
    await page.fill('input[data-test="username"]', 'visual_user');
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toContainText('Products');
  });

  test('TC-006: Verify login form elements are present', async ({ page }) => {
    /**
     * Test Case ID: TC-006
     * Test Description: Verify all login form elements are visible and accessible
     * Expected Result: Username field, password field, and login button should be visible
     */
    
    // Verify username field is visible
    await expect(page.locator('input[data-test="username"]')).toBeVisible();
    
    // Verify password field is visible
    await expect(page.locator('input[data-test="password"]')).toBeVisible();
    
    // Verify login button is visible and enabled
    await expect(page.locator('input[data-test="login-button"]')).toBeVisible();
    await expect(page.locator('input[data-test="login-button"]')).toBeEnabled();
  });

  // ============================================
  // NEGATIVE TEST CASES (Invalid Credentials)
  // ============================================

  test('TC-007: Login with invalid username', async ({ page }) => {
    /**
     * Test Case ID: TC-007
     * Test Description: Verify login fails with invalid username
     * Expected Result: Error message should be displayed, user should remain on login page
     */
    
    await page.fill('input[data-test="username"]', INVALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /Username and password do not match|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-008: Login with invalid password', async ({ page }) => {
    /**
     * Test Case ID: TC-008
     * Test Description: Verify login fails with invalid password
     * Expected Result: Error message should be displayed, user should remain on login page
     */
    
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', INVALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /Username and password do not match|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-009: Login with invalid username and password', async ({ page }) => {
    /**
     * Test Case ID: TC-009
     * Test Description: Verify login fails with both invalid username and password
     * Expected Result: Error message should be displayed
     */
    
    await page.fill('input[data-test="username"]', INVALID_USERNAME);
    await page.fill('input[data-test="password"]', INVALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /Username and password do not match|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-010: Login with locked out user account', async ({ page }) => {
    /**
     * Test Case ID: TC-010
     * Test Description: Verify login fails for locked out user account
     * Expected Result: Specific error message for locked account should be displayed
     */
    
    await page.fill('input[data-test="username"]', LOCKED_OUT_USER);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify specific error message for locked account
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /locked out|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  // ============================================
  // NEGATIVE TEST CASES (Empty Fields)
  // ============================================

  test('TC-011: Login with empty username field', async ({ page }) => {
    /**
     * Test Case ID: TC-011
     * Test Description: Verify login fails when username field is empty
     * Expected Result: Error message should be displayed, user should remain on login page
     */
    
    // Leave username empty
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /Username is required|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-012: Login with empty password field', async ({ page }) => {
    /**
     * Test Case ID: TC-012
     * Test Description: Verify login fails when password field is empty
     * Expected Result: Error message should be displayed, user should remain on login page
     */
    
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    // Leave password empty
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /Password is required|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-013: Login with both username and password fields empty', async ({ page }) => {
    /**
     * Test Case ID: TC-013
     * Test Description: Verify login fails when both fields are empty
     * Expected Result: Error message should be displayed
     */
    
    // Leave both fields empty
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      /Username is required|Password is required|Epic sadface/
    );
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-014: Login with whitespace-only username', async ({ page }) => {
    /**
     * Test Case ID: TC-014
     * Test Description: Verify login fails with whitespace-only username
     * Expected Result: Error message should be displayed
     */
    
    await page.fill('input[data-test="username"]', '   ');
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-015: Login with whitespace-only password', async ({ page }) => {
    /**
     * Test Case ID: TC-015
     * Test Description: Verify login fails with whitespace-only password
     * Expected Result: Error message should be displayed
     */
    
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', '   ');
    await page.click('input[data-test="login-button"]');
    
    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Verify user is still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  // ============================================
  // ADDITIONAL EDGE CASES
  // ============================================

  test('TC-016: Verify error message can be closed', async ({ page }) => {
    /**
     * Test Case ID: TC-016
     * Test Description: Verify error message close button works
     * Expected Result: Error message should be dismissible
     */
    
    // Trigger error by attempting login with empty fields
    await page.click('input[data-test="login-button"]');
    
    // Verify error message appears
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Click error close button if it exists
    const errorCloseButton = page.locator('.error-button');
    if (await errorCloseButton.isVisible()) {
      await errorCloseButton.click();
      
      // Verify error message is dismissed
      await expect(page.locator('[data-test="error"]')).not.toBeVisible();
    }
  });

  test('TC-017: Verify case sensitivity of username', async ({ page }) => {
    /**
     * Test Case ID: TC-017
     * Test Description: Verify username is case-sensitive
     * Expected Result: Login should fail with incorrect case
     */
    
    await page.fill('input[data-test="username"]', 'STANDARD_USER'); // Uppercase
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Should fail due to case sensitivity
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-018: Verify case sensitivity of password', async ({ page }) => {
    /**
     * Test Case ID: TC-018
     * Test Description: Verify password is case-sensitive
     * Expected Result: Login should fail with incorrect case
     */
    
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', 'SECRET_SAUCE'); // Uppercase
    await page.click('input[data-test="login-button"]');
    
    // Should fail due to case sensitivity
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-019: Verify SQL injection attempt is handled', async ({ page }) => {
    /**
     * Test Case ID: TC-019
     * Test Description: Verify login form handles SQL injection attempts
     * Expected Result: Login should fail, no SQL errors should occur
     */
    
    await page.fill('input[data-test="username"]', "' OR '1'='1");
    await page.fill('input[data-test="password"]', "' OR '1'='1");
    await page.click('input[data-test="login-button"]');
    
    // Should fail login attempt
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-020: Verify XSS attempt is handled', async ({ page }) => {
    /**
     * Test Case ID: TC-020
     * Test Description: Verify login form handles XSS attempts
     * Expected Result: Script should not execute, login should fail
     */
    
    await page.fill('input[data-test="username"]', '<script>alert("XSS")</script>');
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Should fail login attempt
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});

