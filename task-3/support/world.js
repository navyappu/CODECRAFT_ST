/**
 * Cucumber World - Context object shared across step definitions
 * Uses Playwright for browser automation
 */
const { chromium } = require('playwright');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

class World {
  constructor() {
    this.browser = null;
    this.page = null;
    this.loginPage = null;
    this.inventoryPage = null;
    this.baseURL = 'https://www.saucedemo.com';
  }

  /**
   * Initialize browser and pages
   */
  async init() {
    const headless = process.env.HEADED !== 'true';
    const { execSync } = require('child_process');
    
    // Try to find system browser
    let executablePath = null;
    try {
      const chromePath = execSync('which google-chrome 2>/dev/null', { encoding: 'utf-8' }).trim();
      if (chromePath) executablePath = chromePath;
    } catch (e) {
      // Try chromium
      try {
        const chromiumPath = execSync('which chromium chromium-browser 2>/dev/null | head -1', { encoding: 'utf-8' }).trim();
        if (chromiumPath) executablePath = chromiumPath;
      } catch (e2) {
        // No system browser found
      }
    }
    
    try {
      const launchOptions = { 
        headless: headless,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
      };
      
      if (executablePath) {
        launchOptions.executablePath = executablePath;
      }
      
      this.browser = await chromium.launch(launchOptions);
    } catch (error) {
      throw new Error(`Failed to launch browser: ${error.message}. Please run: npx playwright install chromium`);
    }
    
    const context = await this.browser.newContext({
      baseURL: this.baseURL
    });
    this.page = await context.newPage();
    this.loginPage = new LoginPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
  }

  /**
   * Cleanup browser
   */
  async cleanup() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  /**
   * Navigate to a URL
   * @param {string} path - Path to navigate to
   */
  async navigateTo(path = '/') {
    await this.page.goto(path);
  }
}

module.exports = World;

