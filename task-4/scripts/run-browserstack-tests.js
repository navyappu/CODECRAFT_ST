#!/usr/bin/env node

/**
 * BrowserStack Test Runner Script
 * 
 * This script helps run BrowserStack tests and provides helpful feedback
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Check for BrowserStack credentials
const username = process.env.BROWSERSTACK_USERNAME;
const accessKey = process.env.BROWSERSTACK_ACCESS_KEY;

console.log('🚀 BrowserStack Cross-Browser Test Runner\n');

if (!username || !accessKey) {
  console.error('❌ BrowserStack credentials not found!');
  console.error('\nPlease set the following environment variables:');
  console.error('  export BROWSERSTACK_USERNAME="your_username"');
  console.error('  export BROWSERSTACK_ACCESS_KEY="your_access_key"');
  console.error('\nGet your credentials from: https://www.browserstack.com/accounts/settings');
  process.exit(1);
}

console.log('✅ BrowserStack credentials found');
console.log(`   Username: ${username}`);
console.log(`   Access Key: ${accessKey.substring(0, 8)}...\n`);

// Get browser selection from command line arguments
const args = process.argv.slice(2);
const browser = args[0] || 'all';

const browsers = {
  all: 'All browsers (Chrome, Firefox, Safari, Edge)',
  chrome: 'Chrome on Windows 11',
  firefox: 'Firefox on Windows 11',
  safari: 'Safari on macOS',
  edge: 'Edge on Windows 11'
};

console.log(`📋 Running tests on: ${browsers[browser] || browsers.all}\n`);

// Set build name
const buildName = `Playwright Test Build - ${new Date().toISOString()}`;
process.env.BROWSERSTACK_BUILD_NAME = buildName;

try {
  let command;
  
  if (browser === 'all') {
    command = 'npx playwright test --config=playwright.browserstack.config.js tests/browserstack-login.spec.js';
  } else {
    command = `npx playwright test --config=playwright.browserstack.config.js --project=browserstack-${browser}-windows tests/browserstack-login.spec.js`;
    if (browser === 'safari') {
      command = `npx playwright test --config=playwright.browserstack.config.js --project=browserstack-safari-macos tests/browserstack-login.spec.js`;
    }
  }
  
  console.log(`🔧 Executing: ${command}\n`);
  console.log('⏳ Starting tests on BrowserStack...\n');
  
  execSync(command, { 
    stdio: 'inherit',
    cwd: path.join(__dirname, '..')
  });
  
  console.log('\n✅ Tests completed!');
  console.log('\n📊 View results:');
  console.log('   - HTML Report: npx playwright show-report browserstack-report');
  console.log('   - BrowserStack Dashboard: https://www.browserstack.com/automate');
  
} catch (error) {
  console.error('\n❌ Tests failed!');
  console.error('\n💡 Troubleshooting:');
  console.error('   1. Check BrowserStack service status');
  console.error('   2. Verify your credentials are correct');
  console.error('   3. Check network connectivity');
  console.error('   4. Review test logs above');
  process.exit(1);
}

