# Testing Projects - Task Organization

This repository contains 5 completed testing tasks, each organized in its own folder.

## Project Structure

```
Project/
├── task-1/          # Simple Calculator Application Test Cases
├── task-2/          # Compatibility Testing for a Basic Web Page
├── task-3/          # Automated Login Test for a Web Application
├── task-4/          # Cross-Browser Testing with BrowserStack
├── task-5/          # Automated UI Tests for E-Commerce Checkout Flow
├── package.json     # Project dependencies
└── README.md        # This file
```

## Task Overview

### Task 1: Simple Calculator Application Test Cases
**Location**: `task-1/`  
**Description**: Test cases documentation for a Simple Calculator Application  
**Files**: 
- `calculator_test_cases.md` - Comprehensive test cases document

### Task 2: Compatibility Testing for a Basic Web Page
**Location**: `task-2/`  
**Description**: Compatibility testing documentation and reports  
**Files**:
- `compatibility_test_report.md` - Compatibility testing report

### Task 3: Automated Login Test for a Web Application
**Location**: `task-3/`  
**Description**: Complete automated login test suite using Playwright and BDD (Cucumber)  
**Structure**:
- `tests/` - Test specification files
- `pages/` - Page Object Model files
- `features/` - Gherkin feature files
- `steps/` - Step definitions
- `support/` - Cucumber support files
- `reports/` - Test reports

### Task 4: Cross-Browser Testing with BrowserStack
**Location**: `task-4/`  
**Description**: Cross-browser testing implementation using BrowserStack  
**Structure**:
- `tests/` - BrowserStack test files
- `scripts/` - Test execution scripts
- Configuration and documentation files

### Task 5: Automated UI Tests for E-Commerce Checkout Flow
**Location**: `task-5/`  
**Description**: Automated UI test suite for e-commerce checkout flow  
**Structure**:
- `tests/` - Checkout test specifications
- `pages/` - Page Object Model for checkout flow
- Configuration and documentation files

## Getting Started

Each task folder contains its own README.md file with detailed information about:
- File structure
- Test coverage
- How to run tests
- Configuration details

Refer to the README.md in each task folder for specific instructions.

## Dependencies

The project uses:
- **Playwright** - For browser automation
- **Cucumber** - For BDD testing
- **Node.js** - Runtime environment

Install dependencies:
```bash
npm install
```

## Notes

- Each task is self-contained in its own folder
- Shared dependencies are managed in the root `package.json`
- Test reports and results are stored within each task folder
- All documentation is included in respective task folders
