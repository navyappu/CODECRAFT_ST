/**
 * Login Page Object Model
 * Contains all selectors and methods for the SauceDemo login page
 */
class LoginPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.usernameInput = 'input[data-test="username"]';
    this.passwordInput = 'input[data-test="password"]';
    this.loginButton = 'input[data-test="login-button"]';
    this.errorMessage = '[data-test="error"]';
    this.errorCloseButton = '.error-button';
    this.loginContainer = '.login_container';
  }

  /**
   * Navigate to the login page
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Fill username field
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    await this.page.fill(this.usernameInput, username);
  }

  /**
   * Fill password field
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.page.fill(this.passwordInput, password);
  }

  /**
   * Click the login button
   * @param {Object} options - Options including timeout
   */
  async clickLogin(options = {}) {
    const timeout = options.timeout || 5000;
    // Use force click if timeout is extended (for performance glitch scenarios)
    const clickOptions = timeout > 10000 ? { timeout, force: true } : { timeout };
    await this.page.click(this.loginButton, clickOptions);
  }

  /**
   * Perform login with credentials
   * @param {string} username - Username to enter
   * @param {string} password - Password to enter
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    return await this.page.textContent(this.errorMessage);
  }

  /**
   * Check if error message is visible
   * @returns {Promise<boolean>} True if error message is visible
   */
  async isErrorMessageVisible() {
    return await this.page.isVisible(this.errorMessage);
  }

  /**
   * Close error message
   */
  async closeErrorMessage() {
    if (await this.page.isVisible(this.errorCloseButton)) {
      await this.page.click(this.errorCloseButton);
    }
  }

  /**
   * Check if login form is visible
   * @returns {Promise<boolean>} True if login form is visible
   */
  async isLoginFormVisible() {
    return await this.page.isVisible(this.loginContainer);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Clear username field
   */
  async clearUsername() {
    await this.page.fill(this.usernameInput, '');
  }

  /**
   * Clear password field
   */
  async clearPassword() {
    await this.page.fill(this.passwordInput, '');
  }

  /**
   * Check if username field is empty
   * @returns {Promise<boolean>} True if username field is empty
   */
  async isUsernameEmpty() {
    const value = await this.page.inputValue(this.usernameInput);
    return value === '';
  }

  /**
   * Check if password field is empty
   * @returns {Promise<boolean>} True if password field is empty
   */
  async isPasswordEmpty() {
    const value = await this.page.inputValue(this.passwordInput);
    return value === '';
  }
}

module.exports = LoginPage;

