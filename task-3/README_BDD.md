# BDD Test Suite with Gherkin, POM, and Step Definitions

This project now includes a complete BDD (Behavior-Driven Development) test suite using:
- **Gherkin** syntax for feature files
- **Page Object Model (POM)** for maintainable code
- **Step Definitions** to map Gherkin steps to test code
- **Cucumber** for BDD test execution

## Project Structure

```
Project/
├── features/
│   └── login.feature          # Gherkin feature file with scenarios
├── pages/
│   ├── LoginPage.js           # Page Object for login page
│   └── InventoryPage.js       # Page Object for inventory page
├── steps/
│   └── login.steps.js         # Step definitions mapping Gherkin to code
├── support/
│   ├── world.js               # Cucumber World (context object)
│   └── hooks.js               # Before/After hooks
├── cucumber.config.js        # Cucumber configuration
└── package.json              # Dependencies and scripts
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install chromium
```

## Running BDD Tests

### Run all BDD tests (Cucumber)
```bash
npm run test:bdd
```

### Run with visible browser
```bash
npm run test:bdd:headed
```

### Run specific scenarios by tag
```bash
# Run only positive tests
TAGS="@positive" npm run test:cucumber

# Run only negative tests
TAGS="@negative" npm run test:cucumber

# Run security tests
TAGS="@security" npm run test:cucumber
```

### Run specific feature file
```bash
npx cucumber-js features/login.feature
```

## Gherkin Feature File

The `features/login.feature` file contains 20 scenarios written in Gherkin syntax:

### Example Scenario:
```gherkin
@positive @bdd
Scenario: TC-001 - Successful login with standard_user credentials
  Given I am on the login page
  When I enter username "standard_user"
  And I enter password "secret_sauce"
  And I click the login button
  Then I should be redirected to the inventory page
  And I should see the "Products" title
  And the menu button should be visible
```

## Page Object Model (POM)

### LoginPage.js
Contains all methods and selectors for the login page:
- `goto()` - Navigate to login page
- `enterUsername(username)` - Enter username
- `enterPassword(password)` - Enter password
- `clickLogin()` - Click login button
- `login(username, password)` - Complete login flow
- `getErrorMessage()` - Get error message text
- `isErrorMessageVisible()` - Check if error is visible
- And more...

### InventoryPage.js
Contains all methods and selectors for the inventory page:
- `isOnInventoryPage()` - Check if on inventory page
- `getProductsTitle()` - Get products title
- `isMenuButtonVisible()` - Check menu button visibility
- And more...

## Step Definitions

Step definitions in `steps/login.steps.js` map Gherkin steps to actual test code:

### Given Steps (Preconditions)
- `Given I am on the login page`

### When Steps (Actions)
- `When I enter username {string}`
- `When I enter password {string}`
- `When I click the login button`
- `When I close the error message`

### Then Steps (Assertions)
- `Then I should be redirected to the inventory page`
- `Then I should see the {string} title`
- `Then I should see an error message`
- `Then I should remain on the login page`
- And more...

## Test Scenarios

### Positive Test Cases (6 scenarios)
- ✅ TC-001: Login with standard_user
- ✅ TC-002: Login with problem_user
- ✅ TC-003: Login with performance_glitch_user
- ✅ TC-004: Login with error_user
- ✅ TC-005: Login with visual_user
- ✅ TC-006: Verify login form elements

### Negative Test Cases - Invalid Credentials (4 scenarios)
- ✅ TC-007: Invalid username
- ✅ TC-008: Invalid password
- ✅ TC-009: Invalid username and password
- ✅ TC-010: Locked out user

### Negative Test Cases - Empty Fields (5 scenarios)
- ✅ TC-011: Empty username
- ✅ TC-012: Empty password
- ✅ TC-013: Both fields empty
- ✅ TC-014: Whitespace-only username
- ✅ TC-015: Whitespace-only password

### Edge Cases (5 scenarios)
- ✅ TC-016: Error message can be closed
- ✅ TC-017: Case sensitivity - username
- ✅ TC-018: Case sensitivity - password
- ✅ TC-019: SQL injection attempt
- ✅ TC-020: XSS attempt

## Test Reports

After running tests, reports are generated in:
- **JSON Report:** `reports/cucumber_report.json`
- **HTML Report:** `reports/cucumber_report.html`

View HTML report:
```bash
open reports/cucumber_report.html
```

## Benefits of BDD Approach

1. **Readable Tests:** Gherkin syntax is human-readable
2. **Maintainable Code:** Page Object Model separates page logic from tests
3. **Reusable Steps:** Step definitions can be reused across scenarios
4. **Collaboration:** Business stakeholders can read and understand tests
5. **Documentation:** Feature files serve as living documentation

## Tags

Scenarios are tagged for easy filtering:
- `@positive` - Positive test cases
- `@negative` - Negative test cases
- `@edge-case` - Edge case scenarios
- `@security` - Security-related tests
- `@bdd` - All BDD scenarios

## Example Usage

### Run only positive tests:
```bash
TAGS="@positive" npm run test:cucumber
```

### Run only security tests:
```bash
TAGS="@security" npm run test:cucumber
```

### Run with specific browser:
Update `support/world.js` to use different browser:
```javascript
const { firefox } = require('playwright');
this.browser = await firefox.launch({ headless: true });
```

## Troubleshooting

### Tests fail with "Executable doesn't exist"
Install Playwright browsers:
```bash
npx playwright install chromium
```

### Step definitions not found
Ensure step definitions are in `steps/` directory and hooks are in `support/` directory.

### Feature file not found
Ensure feature files are in `features/` directory with `.feature` extension.

## Additional Resources

- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/)
- [Playwright Documentation](https://playwright.dev/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

---

**Note:** Both the original Playwright test suite (`tests/login.spec.js`) and the new BDD test suite (`features/login.feature`) are available. You can use either approach based on your preference.

