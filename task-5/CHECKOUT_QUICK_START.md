# Checkout Flow Tests - Quick Start Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
npx playwright install
```

### 2. Run Tests
```bash
# Run all checkout tests
npm run test:checkout

# Run with visible browser
npm run test:checkout:headed

# Run in interactive UI mode
npm run test:checkout:ui
```

### 3. View Results
```bash
# View HTML report
npm run test:checkout:report
```

## Test Structure

```
Project/
├── tests/
│   └── checkout.spec.js          # Main test file (8 test cases)
├── pages/
│   ├── HomePage.js                # Home page interactions
│   ├── CartPage.js                # Cart page interactions
│   ├── CheckoutPage.js            # Checkout process
│   ├── OrderConfirmationPage.js   # Order confirmation
│   └── AuthenticationPage.js      # Login/authentication
├── playwright.checkout.config.js  # Test configuration
└── CHECKOUT_TEST_DOCUMENTATION.md # Full documentation
```

## Test Cases Overview

| Test ID | Description | Status |
|---------|-------------|--------|
| TC-CHK-001 | Complete checkout flow | ✅ |
| TC-CHK-002 | Page transitions verification | ✅ |
| TC-CHK-003 | Form validation (terms) | ✅ |
| TC-CHK-004 | Multiple items in cart | ✅ |
| TC-CHK-005 | Cart functionality | ✅ |
| TC-CHK-006 | Payment methods | ✅ |
| TC-CHK-007 | Product details verification | ✅ |
| TC-CHK-008 | Error handling | ✅ |

## Important Notes

⚠️ **Authentication Required**: Some tests require user login. Update credentials in `tests/checkout.spec.js`:
```javascript
const TEST_EMAIL = 'your-email@example.com';
const TEST_PASSWORD = 'your-password';
```

⚠️ **Account Creation**: You may need to create an account on http://www.automationpractice.pl/index.php before running tests.

## Common Commands

```bash
# Run specific test
npx playwright test --config=playwright.checkout.config.js -g "TC-CHK-001"

# Run on specific browser
npx playwright test --config=playwright.checkout.config.js --project=chromium

# Debug mode
npm run test:checkout:debug

# Generate report
npm run test:checkout:report
```

## What's Tested

✅ Adding items to cart  
✅ Cart page navigation  
✅ Checkout process (address, shipping, payment)  
✅ Form validation  
✅ Page transitions  
✅ Order confirmation  
✅ Error handling  

For detailed documentation, see [CHECKOUT_TEST_DOCUMENTATION.md](./CHECKOUT_TEST_DOCUMENTATION.md)

