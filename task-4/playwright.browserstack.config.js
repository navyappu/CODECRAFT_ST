// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for BrowserStack cross-browser testing
 * This configuration runs tests on BrowserStack's cloud infrastructure
 * 
 * Setup Instructions:
 * 1. Sign up for BrowserStack account at https://www.browserstack.com/
 * 2. Get your username and access key from https://www.browserstack.com/accounts/settings
 * 3. Set environment variables:
 *    export BROWSERSTACK_USERNAME="your_username"
 *    export BROWSERSTACK_ACCESS_KEY="your_access_key"
 * 4. Run tests: npm run test:browserstack
 */

// BrowserStack credentials from environment variables
const BROWSERSTACK_USERNAME = process.env.BROWSERSTACK_USERNAME || '';
const BROWSERSTACK_ACCESS_KEY = process.env.BROWSERSTACK_ACCESS_KEY || '';
const BROWSERSTACK_BUILD_NAME = process.env.BROWSERSTACK_BUILD_NAME || `Playwright Test Build - ${new Date().toISOString()}`;

if (!BROWSERSTACK_USERNAME || !BROWSERSTACK_ACCESS_KEY) {
  console.warn('⚠️  BrowserStack credentials not found!');
  console.warn('Please set BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY environment variables.');
  console.warn('You can get your credentials from: https://www.browserstack.com/accounts/settings');
}

/**
 * Helper function to create BrowserStack capabilities
 */
function getBrowserStackCapabilities(browserName, browserVersion, os, osVersion) {
  return {
    'browserstack.username': BROWSERSTACK_USERNAME,
    'browserstack.accessKey': BROWSERSTACK_ACCESS_KEY,
    'browserstack.build': BROWSERSTACK_BUILD_NAME,
    'browserstack.name': `Login Test - ${browserName} ${browserVersion} on ${os} ${osVersion}`,
    'browserstack.debug': 'true',
    'browserstack.console': 'info',
    'browserstack.networkLogs': 'true',
    'browserstack.video': 'true',
    'browserstack.timezone': 'UTC',
  };
}

/**
 * Helper function to create Playwright connect options for BrowserStack
 */
function getBrowserStackConnectOptions(browserName, browserVersion, os, osVersion) {
  const capabilities = getBrowserStackCapabilities(browserName, browserVersion, os, osVersion);
  
  return {
    wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify(capabilities))}`,
    timeout: 30000,
  };
}

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 4, // Run 4 browsers in parallel
  
  reporter: [
    ['html', { outputFolder: 'browserstack-report' }],
    ['list'],
    ['json', { outputFile: 'browserstack-results.json' }],
    ['junit', { outputFile: 'browserstack-results.xml' }]
  ],
  
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // BrowserStack connection will be set per project
  },

  /* Configure projects for BrowserStack browsers */
  projects: [
    // Chrome on Windows 11
    {
      name: 'browserstack-chrome-windows',
      use: {
        ...devices['Desktop Chrome'],
        // Connect to BrowserStack using CDP endpoint
        connectOptions: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify({
            'browserstack.username': BROWSERSTACK_USERNAME,
            'browserstack.accessKey': BROWSERSTACK_ACCESS_KEY,
            'browserstack.build': BROWSERSTACK_BUILD_NAME,
            'browserstack.name': 'Login Test - Chrome Latest on Windows 11',
            browserName: 'Chrome',
            browserVersion: 'latest',
            os: 'Windows',
            osVersion: '11',
            'browserstack.debug': 'true',
            'browserstack.console': 'info',
            'browserstack.networkLogs': 'true',
            'browserstack.video': 'true',
            'browserstack.timezone': 'UTC',
          }))}`,
          timeout: 60000,
        },
      },
    },

    // Firefox on Windows 11
    {
      name: 'browserstack-firefox-windows',
      use: {
        ...devices['Desktop Firefox'],
        connectOptions: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify({
            'browserstack.username': BROWSERSTACK_USERNAME,
            'browserstack.accessKey': BROWSERSTACK_ACCESS_KEY,
            'browserstack.build': BROWSERSTACK_BUILD_NAME,
            'browserstack.name': 'Login Test - Firefox Latest on Windows 11',
            browserName: 'Firefox',
            browserVersion: 'latest',
            os: 'Windows',
            osVersion: '11',
            'browserstack.debug': 'true',
            'browserstack.console': 'info',
            'browserstack.networkLogs': 'true',
            'browserstack.video': 'true',
            'browserstack.timezone': 'UTC',
          }))}`,
          timeout: 60000,
        },
      },
    },

    // Safari on macOS
    {
      name: 'browserstack-safari-macos',
      use: {
        ...devices['Desktop Safari'],
        connectOptions: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify({
            'browserstack.username': BROWSERSTACK_USERNAME,
            'browserstack.accessKey': BROWSERSTACK_ACCESS_KEY,
            'browserstack.build': BROWSERSTACK_BUILD_NAME,
            'browserstack.name': 'Login Test - Safari Latest on macOS',
            browserName: 'Safari',
            browserVersion: 'latest',
            os: 'OS X',
            osVersion: 'Ventura',
            'browserstack.debug': 'true',
            'browserstack.console': 'info',
            'browserstack.networkLogs': 'true',
            'browserstack.video': 'true',
            'browserstack.timezone': 'UTC',
          }))}`,
          timeout: 60000,
        },
      },
    },

    // Edge on Windows 11
    {
      name: 'browserstack-edge-windows',
      use: {
        ...devices['Desktop Edge'],
        connectOptions: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify({
            'browserstack.username': BROWSERSTACK_USERNAME,
            'browserstack.accessKey': BROWSERSTACK_ACCESS_KEY,
            'browserstack.build': BROWSERSTACK_BUILD_NAME,
            'browserstack.name': 'Login Test - Edge Latest on Windows 11',
            browserName: 'Edge',
            browserVersion: 'latest',
            os: 'Windows',
            osVersion: '11',
            'browserstack.debug': 'true',
            'browserstack.console': 'info',
            'browserstack.networkLogs': 'true',
            'browserstack.video': 'true',
            'browserstack.timezone': 'UTC',
          }))}`,
          timeout: 60000,
        },
      },
    },
  ],
});

