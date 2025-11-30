# BrowserStack Cross-Browser Testing Setup Guide

This guide explains how to set up and run automated tests on BrowserStack's cloud infrastructure for cross-browser compatibility testing.

## Prerequisites

1. **BrowserStack Account**
   - Sign up for a free account at [https://www.browserstack.com/](https://www.browserstack.com/)
   - Free trial includes 100 minutes of automated testing

2. **BrowserStack Credentials**
   - Go to [BrowserStack Account Settings](https://www.browserstack.com/accounts/settings)
   - Copy your **Username** and **Access Key**

## Setup Instructions

### Step 1: Set Environment Variables

Set your BrowserStack credentials as environment variables:

**Linux/Mac:**
```bash
export BROWSERSTACK_USERNAME="your_username"
export BROWSERSTACK_ACCESS_KEY="your_access_key"
```

**Windows (PowerShell):**
```powershell
$env:BROWSERSTACK_USERNAME="your_username"
$env:BROWSERSTACK_ACCESS_KEY="your_access_key"
```

**Windows (Command Prompt):**
```cmd
set BROWSERSTACK_USERNAME=your_username
set BROWSERSTACK_ACCESS_KEY=your_access_key
```

### Step 2: Verify Configuration

Check that your credentials are set:
```bash
echo $BROWSERSTACK_USERNAME
echo $BROWSERSTACK_ACCESS_KEY
```

### Step 3: Run Tests

Run tests on all browsers:
```bash
npm run test:browserstack
```

Run tests on specific browsers:
```bash
# Chrome only
npm run test:browserstack:chrome

# Firefox only
npm run test:browserstack:firefox

# Safari only
npm run test:browserstack:safari

# Edge only
npm run test:browserstack:edge
```

## Test Configuration

The BrowserStack configuration is defined in `playwright.browserstack.config.js` and includes:

### Browsers Tested

1. **Chrome** - Latest version on Windows 11
2. **Firefox** - Latest version on Windows 11
3. **Safari** - Latest version on macOS Ventura
4. **Edge** - Latest version on Windows 11

### Test Suite

The test suite (`tests/browserstack-login.spec.js`) includes:

- ✅ Successful login with valid credentials
- ✅ Login form elements visibility
- ✅ Login failure with invalid credentials
- ✅ Validation for empty username
- ✅ Validation for empty password
- ✅ Error message close functionality
- ✅ Form input field interactions
- ✅ Page layout and styling consistency

## Test Results

After running tests, results will be available in:

- **HTML Report:** `browserstack-report/index.html`
- **JSON Results:** `browserstack-results.json`
- **JUnit XML:** `browserstack-results.xml`

View the HTML report:
```bash
npx playwright show-report browserstack-report
```

## BrowserStack Dashboard

You can also view test results on BrowserStack's dashboard:

1. Go to [BrowserStack Automate Dashboard](https://www.browserstack.com/automate)
2. View your test sessions
3. Access screenshots, videos, and logs for each test

## Troubleshooting

### Issue: "BrowserStack credentials not found"

**Solution:** Make sure you've set the environment variables:
```bash
export BROWSERSTACK_USERNAME="your_username"
export BROWSERSTACK_ACCESS_KEY="your_access_key"
```

### Issue: Connection timeout

**Solution:** 
- Check your internet connection
- Verify BrowserStack service status
- Increase timeout in configuration if needed

### Issue: Tests fail on specific browser

**Solution:**
- Check BrowserStack logs for browser-specific issues
- Review screenshots and videos in BrowserStack dashboard
- Verify browser version compatibility

## Additional Resources

- [BrowserStack Documentation](https://www.browserstack.com/docs)
- [Playwright BrowserStack Integration](https://www.browserstack.com/docs/automate/playwright)
- [BrowserStack Capabilities Generator](https://www.browserstack.com/automate/capabilities)

## Notes

- BrowserStack free tier includes 100 minutes of automated testing
- Tests run in parallel across browsers for faster execution
- All test sessions are recorded with video and screenshots
- Network logs and console logs are captured for debugging

