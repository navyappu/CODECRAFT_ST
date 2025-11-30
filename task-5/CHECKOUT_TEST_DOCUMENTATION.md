# E-Commerce Checkout Flow Test Documentation

## Overview

This document describes the automated UI test suite for the e-commerce checkout flow on the Automation Practice website (http://www.automationpractice.pl/index.php).

## Test Suite Information

- **Test Tool**: Playwright
- **Test Framework**: @playwright/test
- **Architecture**: Page Object Model (POM)
- **Test Site**: http://www.automationpractice.pl/index.php
- **Test File**: `tests/checkout.spec.js`
- **Configuration**: `playwright.checkout.config.js`

## Test Coverage

The test suite covers the complete e-commerce checkout flow including:

1. **Adding Items to Cart**
   - Adding single product to cart
   - Adding multiple products to cart
   - Verifying product added confirmation

2. **Cart Management**
   - Viewing cart contents
   - Updating product quantities
   - Verifying cart totals

3. **Checkout Process**
   - Navigation through checkout steps
   - Address step
   - Shipping step with terms acceptance
   - Payment method selection
   - Order confirmation

4. **Form Validation**
   - Terms and conditions validation
   - Error message verification
   - Form field validation

5. **Page Transitions**
   - Home → Cart
   - Cart → Checkout
   - Checkout steps navigation
   - Order confirmation

## Page Objects

The test suite uses Page Object Model pattern for maintainability:

### HomePage (`pages/HomePage.js`)
- Product selection and adding to cart
- Modal interactions
- Navigation to cart

### CartPage (`pages/CartPage.js`)
- Cart item management
- Quantity updates
- Proceeding to checkout

### CheckoutPage (`pages/CheckoutPage.js`)
- Address step navigation
- Shipping step with terms acceptance
- Payment method selection
- Order confirmation

### OrderConfirmationPage (`pages/OrderConfirmationPage.js`)
- Success message verification
- Order reference retrieval
- Order details verification

### AuthenticationPage (`pages/AuthenticationPage.js`)
- User login functionality
- Account creation (if needed)

## Test Cases

### TC-CHK-001: Complete Checkout Flow
**Description**: End-to-end checkout process from adding product to order confirmation

**Steps**:
1. Add product to cart
2. Verify product added modal
3. Proceed to checkout
4. Navigate through checkout steps
5. Select payment method
6. Confirm order
7. Verify order confirmation

**Expected Result**: Order successfully placed with confirmation message

### TC-CHK-002: Verify Page Transitions
**Description**: Verify all page transitions during checkout flow

**Steps**:
1. Start from home page
2. Add product and verify modal
3. Navigate to cart
4. Navigate to checkout
5. Verify each step transition

**Expected Result**: All transitions work correctly

### TC-CHK-003: Form Validation - Terms and Conditions
**Description**: Verify form validation when terms are not accepted

**Steps**:
1. Navigate to shipping step
2. Attempt to proceed without accepting terms
3. Verify validation error
4. Verify still on shipping step

**Expected Result**: Validation error displayed, user remains on shipping step

### TC-CHK-004: Add Multiple Items to Cart
**Description**: Add multiple items and verify cart contents

**Steps**:
1. Add first product
2. Continue shopping
3. Add second product
4. Verify cart contains all items

**Expected Result**: All items present in cart

### TC-CHK-005: Cart Functionality
**Description**: Verify cart operations (update quantity, delete items)

**Steps**:
1. Add product to cart
2. Update quantity
3. Verify cart updates

**Expected Result**: Cart updates correctly

### TC-CHK-006: Payment Methods
**Description**: Verify checkout with different payment methods

**Steps**:
1. Navigate to payment step
2. Select bank wire payment
3. Verify payment method selection

**Expected Result**: Payment method selected successfully

### TC-CHK-007: Product Details in Checkout
**Description**: Verify product details shown correctly in checkout

**Steps**:
1. Add product to cart
2. Proceed to checkout
3. Verify product details in summary

**Expected Result**: Product information accurate

### TC-CHK-008: Error Handling
**Description**: Verify error handling and recovery

**Steps**:
1. Add product to cart
2. Verify cart accessibility
3. Test continue shopping
4. Verify navigation back to home

**Expected Result**: Errors handled gracefully, navigation works

## Running the Tests

### Prerequisites
```bash
npm install
npx playwright install
```

### Run All Checkout Tests
```bash
npm run test:checkout
```

### Run Tests in Headed Mode (Visible Browser)
```bash
npm run test:checkout:headed
```

### Run Tests in UI Mode (Interactive)
```bash
npm run test:checkout:ui
```

### Run Tests in Debug Mode
```bash
npm run test:checkout:debug
```

### View Test Report
```bash
npm run test:checkout:report
```

### Run Specific Test
```bash
npx playwright test --config=playwright.checkout.config.js tests/checkout.spec.js -g "TC-CHK-001"
```

### Run on Specific Browser
```bash
npx playwright test --config=playwright.checkout.config.js --project=chromium
npx playwright test --config=playwright.checkout.config.js --project=firefox
npx playwright test --config=playwright.checkout.config.js --project=webkit
```

## Configuration

The checkout tests use a dedicated configuration file (`playwright.checkout.config.js`) with the following settings:

- **Base URL**: http://www.automationpractice.pl
- **Workers**: 1 (sequential execution to avoid conflicts)
- **Retries**: 2 on CI, 0 locally
- **Timeout**: 30 seconds for navigation, 15 seconds for actions
- **Viewport**: 1280x720
- **Reporters**: HTML, List, JSON

## Test Execution Flow

```
Home Page
  ↓
Add Product to Cart
  ↓
Product Added Modal
  ↓
Cart Page
  ↓
Proceed to Checkout
  ↓
Authentication (if not logged in)
  ↓
Address Step
  ↓
Shipping Step (with terms acceptance)
  ↓
Payment Step
  ↓
Order Confirmation
```

## Known Issues and Considerations

### 1. Authentication Requirement
**Issue**: The checkout process requires user authentication. The test suite attempts to login but may need valid credentials.

**Workaround**: 
- Create a test account on the website
- Update `TEST_EMAIL` and `TEST_PASSWORD` in `checkout.spec.js`
- Or use existing account credentials

**Status**: Tests handle authentication gracefully and skip steps if login fails

### 2. Account Creation
**Issue**: First-time users need to create an account before checkout.

**Workaround**: 
- Manually create an account before running tests
- Or implement account creation in test setup

**Status**: Tests will attempt to login, and if authentication fails, some tests may skip certain steps

### 3. Product Availability
**Issue**: Some products may be out of stock.

**Workaround**: 
- Tests use `addFirstProductToCart()` which selects the first available product
- If all products are out of stock, tests will fail appropriately

**Status**: Tests handle product selection dynamically

### 4. Modal Timing
**Issue**: Product added modal may take time to appear.

**Workaround**: 
- Tests use `waitForSelector` with appropriate timeouts
- Modal interactions wait for visibility before proceeding

**Status**: Handled with proper waits

### 5. Terms and Conditions Validation
**Issue**: Validation error message format may vary.

**Workaround**: 
- Tests check for error visibility and capture error messages
- Validation test verifies that user cannot proceed without accepting terms

**Status**: Tests verify validation but may need adjustment based on actual error messages

### 6. Payment Method Selection
**Issue**: Order confirmation requires completing the payment process.

**Workaround**: 
- Tests select payment method but may not complete full order in all scenarios
- TC-CHK-001 completes full order, others may stop at payment selection

**Status**: Main flow test completes order, others verify payment selection

## Test Results

### Expected Output
```
Running 8 tests using 1 worker

  ✓ tests/checkout.spec.js:20:5 › E-Commerce Checkout Flow Tests › TC-CHK-001: Complete checkout flow (XXs)
  ✓ tests/checkout.spec.js:XX:5 › E-Commerce Checkout Flow Tests › TC-CHK-002: Verify page transitions (XXs)
  ✓ tests/checkout.spec.js:XX:5 › E-Commerce Checkout Flow Tests › TC-CHK-003: Verify form validation (XXs)
  ...

  8 passed (XXs)
```

### Test Reports
- **HTML Report**: `playwright-report-checkout/index.html`
- **JSON Report**: `test-results-checkout.json`

## Troubleshooting

### Tests Fail with Timeout
- Increase timeout in `playwright.checkout.config.js`
- Check network connectivity
- Verify website is accessible

### Authentication Errors
- Update credentials in test file
- Create account manually if needed
- Check if website requires account creation

### Element Not Found
- Website structure may have changed
- Update selectors in page objects
- Run in headed mode to see what's happening

### Modal Not Appearing
- Check if product is in stock
- Verify website is loading correctly
- Increase wait timeouts

## Best Practices

1. **Run tests sequentially**: Checkout flow should run one test at a time to avoid conflicts
2. **Use valid credentials**: Update test credentials for authentication
3. **Check website status**: Ensure website is accessible before running tests
4. **Review test reports**: Check HTML reports for detailed failure information
5. **Update selectors**: If website structure changes, update page object selectors

## Future Enhancements

1. **Account Creation**: Automate account creation in test setup
2. **Data-Driven Tests**: Use test data files for different scenarios
3. **Cross-Browser Testing**: Run on multiple browsers and devices
4. **API Integration**: Verify order creation via API
5. **Performance Testing**: Measure checkout flow performance
6. **Visual Regression**: Add visual comparison tests

## Contact and Support

For issues or questions about the test suite:
- Review test logs and reports
- Check page object selectors
- Verify website accessibility
- Update credentials if needed

## Version History

- **v1.0.0** (Initial Release)
  - Complete checkout flow tests
  - Page Object Model implementation
  - 8 comprehensive test cases
  - Form validation tests
  - Page transition verification

