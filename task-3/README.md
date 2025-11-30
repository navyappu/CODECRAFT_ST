# Task 3: Automated Login Test for a Web Application

## Description
This folder contains the complete automated login test suite for a web application using Playwright and BDD (Cucumber).

## Structure
```
task-3/
├── tests/              # Test specification files
├── pages/              # Page Object Model files
├── features/           # Gherkin feature files
├── steps/              # Step definitions
├── support/            # Cucumber support files
└── reports/            # Test reports
```

## Files

### Test Files
- `tests/login.spec.js` - Main login test suite with comprehensive test cases

### Page Objects
- `pages/LoginPage.js` - Login page object model
- `pages/InventoryPage.js` - Inventory page object model

### BDD Files
- `features/login.feature` - Gherkin feature file
- `steps/login.steps.js` - Step definitions
- `support/hooks.js` - Cucumber hooks
- `support/world.js` - Cucumber world context

### Configuration
- `playwright.config.js` - Playwright configuration
- `cucumber.config.js` - Cucumber configuration
- `.cucumberrc.js` - Cucumber runtime configuration

### Documentation
- `README_BDD.md` - BDD test suite documentation
- `login_test_summary.md` - Login test summary
- `TEST_RESULTS_SUMMARY.md` - Test results summary
- `TEST_STATUS.md` - Test status documentation

### Reports
- `reports/cucumber_report.html` - HTML test report
- `reports/cucumber_report.json` - JSON test report

## Test Coverage
- Positive test cases (valid credentials)
- Negative test cases (invalid credentials)
- Edge cases and security testing
- BDD scenarios with Gherkin syntax

