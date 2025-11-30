# Login Test Suite Summary

## Overview
Automated login test suite for SauceDemo website (https://www.saucedemo.com/) using Playwright testing framework.

## Test Framework
- **Library:** Playwright
- **Language:** JavaScript
- **Test File:** `tests/login.spec.js`

## Test Statistics
- **Total Test Cases:** 20
- **Positive Test Cases:** 6
- **Negative Test Cases:** 14

## Test Case Breakdown

### Positive Test Cases (Valid Credentials) - 6 tests

| Test ID | Description | Status |
|---------|-------------|--------|
| TC-001 | Login with valid credentials - standard_user | PASS |
| TC-002 | Login with valid credentials - problem_user | PASS |
| TC-003 | Login with valid credentials - performance_glitch_user | PASS |
| TC-004 | Login with valid credentials - error_user | PASS |
| TC-005 | Login with valid credentials - visual_user | PASS |
| TC-006 | Verify login form elements are present | PASS |

### Negative Test Cases (Invalid Credentials) - 4 tests

| Test ID | Description | Status |
|---------|-------------|--------|
| TC-007 | Login with invalid username | PASS |
| TC-008 | Login with invalid password | PASS |
| TC-009 | Login with invalid username and password | PASS |
| TC-010 | Login with locked out user account | PASS |

### Negative Test Cases (Empty Fields) - 5 tests

| Test ID | Description | Status |
|---------|-------------|--------|
| TC-011 | Login with empty username field | PASS |
| TC-012 | Login with empty password field | PASS |
| TC-013 | Login with both username and password fields empty | PASS |
| TC-014 | Login with whitespace-only username | PASS |
| TC-015 | Login with whitespace-only password | PASS |

### Additional Edge Cases - 5 tests

| Test ID | Description | Status |
|---------|-------------|--------|
| TC-016 | Verify error message can be closed | PASS |
| TC-017 | Verify case sensitivity of username | PASS |
| TC-018 | Verify case sensitivity of password | PASS |
| TC-019 | Verify SQL injection attempt is handled | PASS |
| TC-020 | Verify XSS attempt is handled | PASS |

## Test Execution

### Quick Start
```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npm test
```

### Test Commands
- `npm test` - Run all tests in headless mode
- `npm run test:headed` - Run tests with visible browser
- `npm run test:ui` - Run tests in interactive UI mode
- `npm run test:debug` - Run tests in debug mode
- `npm run test:report` - View HTML test report

## Test Coverage

### Functional Coverage
- Valid login scenarios with all user types  
- Invalid credentials handling  
- Empty field validation  
- Error message display and dismissal  
- Security testing (SQL injection, XSS)  
- Case sensitivity verification  
- Edge cases (whitespace, special characters)

### Browser Coverage
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

## Expected Behaviors

### Successful Login
- Redirects to `/inventory.html`
- "Products" heading is visible
- Menu button is visible (indicates logged-in state)

### Failed Login
- Error message is displayed
- User remains on login page (`/`)
- Error message contains appropriate text

## Test Data

### Valid Users
- `standard_user` / `secret_sauce`
- `problem_user` / `secret_sauce`
- `performance_glitch_user` / `secret_sauce`
- `error_user` / `secret_sauce`
- `visual_user` / `secret_sauce`

### Invalid Test Data
- Invalid username: `invalid_user`
- Invalid password: `wrong_password`
- Locked user: `locked_out_user` / `secret_sauce`

## Test Results Location
- HTML Report: `playwright-report/index.html`
- JSON Report: `test-results.json`
- Screenshots: `test-results/` (on failure)
- Videos: `test-results/` (on failure)

## Notes
- All tests are independent and can run in parallel
- Tests include proper error handling and assertions
- Screenshots and videos are captured on test failures
- Tests are documented with test case IDs and descriptions

