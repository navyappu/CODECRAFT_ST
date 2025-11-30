/**
 * Authentication Page Object Model
 * Contains all selectors and methods for login/authentication page
 */
class AuthenticationPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.emailInput = '#email';
    this.passwordInput = '#passwd';
    this.signInButton = '#SubmitLogin';
    this.createAccountEmailInput = '#email_create';
    this.createAccountButton = '#SubmitCreate';
    this.errorMessage = '.alert-danger li';
    this.authenticationPageTitle = 'h1.page-heading';
  }

  /**
   * Navigate to authentication page
   */
  async goto() {
    await this.page.goto('http://www.automationpractice.pl/index.php?controller=authentication');
  }

  /**
   * Check if on authentication page
   * @returns {Promise<boolean>} True if on authentication page
   */
  async isOnAuthenticationPage() {
    const url = this.page.url();
    return url.includes('controller=authentication');
  }

  /**
   * Enter email for login
   * @param {string} email - Email address
   */
  async enterEmail(email) {
    await this.page.fill(this.emailInput, email);
  }

  /**
   * Enter password for login
   * @param {string} password - Password
   */
  async enterPassword(password) {
    await this.page.fill(this.passwordInput, password);
  }

  /**
   * Click sign in button
   */
  async clickSignIn() {
    await this.page.click(this.signInButton);
  }

  /**
   * Perform login
   * @param {string} email - Email address
   * @param {string} password - Password
   */
  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickSignIn();
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    const error = await this.page.locator(this.errorMessage).first();
    if (await error.isVisible()) {
      return await error.textContent();
    }
    return null;
  }

  /**
   * Check if error message is visible
   * @returns {Promise<boolean>} True if error is visible
   */
  async isErrorMessageVisible() {
    return await this.page.isVisible(this.errorMessage);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = AuthenticationPage;

