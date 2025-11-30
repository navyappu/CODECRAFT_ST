# Calculator Test Cases

**Application Under Test:** Simple Calculator  
**Demo Site:** https://dunizb.github.io/sCalc/  
**Date:** 2024

---

## Test Suite: Basic Arithmetic Operations

### TC-001: Addition of Two Positive Numbers
**Test Case ID:** TC-001  
**Test Description:** Verify that the calculator correctly adds two positive integers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "+" operator
3. Click on digit "3"
4. Click on "=" button
**Expected Results:** Display shows "8"

---

### TC-002: Addition of Two Negative Numbers
**Test Case ID:** TC-002  
**Test Description:** Verify that the calculator correctly adds two negative numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on "-" button
2. Click on digit "5"
3. Click on "+" operator
4. Click on "-" button
5. Click on digit "3"
6. Click on "=" button
**Expected Results:** Display shows "-8"

---

### TC-003: Addition of Positive and Negative Number
**Test Case ID:** TC-003  
**Test Description:** Verify that the calculator correctly adds a positive number and a negative number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "7"
2. Click on "+" operator
3. Click on "-" button
4. Click on digit "4"
5. Click on "=" button
**Expected Results:** Display shows "3"

---

### TC-004: Addition of Decimal Numbers
**Test Case ID:** TC-004  
**Test Description:** Verify that the calculator correctly adds two decimal numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "2"
2. Click on "." button
3. Click on digit "5"
4. Click on "+" operator
5. Click on digit "3"
6. Click on "." button
7. Click on digit "7"
8. Click on "=" button
**Expected Results:** Display shows "6.2"

---

### TC-005: Subtraction of Two Positive Numbers
**Test Case ID:** TC-005  
**Test Description:** Verify that the calculator correctly subtracts two positive integers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "9"
2. Click on "-" operator
3. Click on digit "4"
4. Click on "=" button
**Expected Results:** Display shows "5"

---

### TC-006: Subtraction Resulting in Negative Number
**Test Case ID:** TC-006  
**Test Description:** Verify that the calculator correctly handles subtraction when result is negative  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "3"
2. Click on "-" operator
3. Click on digit "7"
4. Click on "=" button
**Expected Results:** Display shows "-4"

---

### TC-007: Subtraction of Decimal Numbers
**Test Case ID:** TC-007  
**Test Description:** Verify that the calculator correctly subtracts two decimal numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on "." button
3. Click on digit "5"
4. Click on "-" operator
5. Click on digit "0"
6. Click on "." button
7. Click on digit "8"
8. Click on "=" button
**Expected Results:** Display shows "0.7"

---

### TC-008: Multiplication of Two Positive Numbers
**Test Case ID:** TC-008  
**Test Description:** Verify that the calculator correctly multiplies two positive integers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "6"
2. Click on "×" operator
3. Click on digit "7"
4. Click on "=" button
**Expected Results:** Display shows "42"

---

### TC-009: Multiplication of Positive and Negative Number
**Test Case ID:** TC-009  
**Test Description:** Verify that the calculator correctly multiplies a positive number with a negative number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "×" operator
3. Click on "-" button
4. Click on digit "3"
5. Click on "=" button
**Expected Results:** Display shows "-15"

---

### TC-010: Multiplication of Decimal Numbers
**Test Case ID:** TC-010  
**Test Description:** Verify that the calculator correctly multiplies two decimal numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "2"
2. Click on "." button
3. Click on digit "5"
4. Click on "×" operator
5. Click on digit "4"
6. Click on "=" button
**Expected Results:** Display shows "10"

---

### TC-011: Division of Two Positive Numbers
**Test Case ID:** TC-011  
**Test Description:** Verify that the calculator correctly divides two positive integers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on digit "5"
3. Click on "÷" operator
4. Click on digit "3"
5. Click on "=" button
**Expected Results:** Display shows "5"

---

### TC-012: Division Resulting in Decimal
**Test Case ID:** TC-012  
**Test Description:** Verify that the calculator correctly handles division resulting in decimal  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "7"
2. Click on "÷" operator
3. Click on digit "2"
4. Click on "=" button
**Expected Results:** Display shows "3.5"

---

### TC-013: Division of Decimal Numbers
**Test Case ID:** TC-013  
**Test Description:** Verify that the calculator correctly divides two decimal numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on "." button
3. Click on digit "5"
4. Click on "÷" operator
5. Click on digit "0"
6. Click on "." button
7. Click on digit "5"
8. Click on "=" button
**Expected Results:** Display shows "3"

---

### TC-014: Division by Zero
**Test Case ID:** TC-014  
**Test Description:** Verify that the calculator handles division by zero error appropriately  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on digit "0"
3. Click on "÷" operator
4. Click on digit "0"
5. Click on "=" button
**Expected Results:** Display shows "Error" or "Infinity" or appropriate error message (behavior may vary by implementation)

---

### TC-015: Division of Zero by a Number
**Test Case ID:** TC-015  
**Test Description:** Verify that the calculator correctly handles division of zero by a number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "0"
2. Click on "÷" operator
3. Click on digit "5"
4. Click on "=" button
**Expected Results:** Display shows "0"

---

## Test Suite: BODMAS (Order of Operations)

### TC-016: Addition and Multiplication (BODMAS)
**Test Case ID:** TC-016  
**Test Description:** Verify that the calculator follows BODMAS rule: multiplication before addition  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "2"
2. Click on "+" operator
3. Click on digit "3"
4. Click on "×" operator
5. Click on digit "4"
6. Click on "=" button
**Expected Results:** Display shows "14" (3×4=12, then 2+12=14, following BODMAS)

---

### TC-017: Subtraction and Division (BODMAS)
**Test Case ID:** TC-017  
**Test Description:** Verify that the calculator follows BODMAS rule: division before subtraction  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on digit "0"
3. Click on "-" operator
4. Click on digit "8"
5. Click on "÷" operator
6. Click on digit "2"
7. Click on "=" button
**Expected Results:** Display shows "6" (8÷2=4, then 10-4=6, following BODMAS)

---

### TC-018: Multiple Operations with BODMAS
**Test Case ID:** TC-018  
**Test Description:** Verify that the calculator correctly handles complex expression following BODMAS  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "2"
2. Click on "+" operator
3. Click on digit "3"
4. Click on "×" operator
5. Click on digit "4"
6. Click on "-" operator
7. Click on digit "1"
8. Click on digit "0"
9. Click on "÷" operator
10. Click on digit "2"
11. Click on "=" button
**Expected Results:** Display shows "9" (3×4=12, 10÷2=5, then 2+12-5=9, following BODMAS)

---

### TC-019: Parentheses/Brackets Handling (if supported)
**Test Case ID:** TC-019  
**Test Description:** Verify that the calculator handles parentheses/brackets if the feature is supported  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. If calculator supports parentheses, enter: (2+3)×4
2. Click on "=" button
**Expected Results:** Display shows "20" (2+3=5, then 5×4=20)  
**Note:** This test case is applicable only if the calculator supports parentheses/brackets

---

## Test Suite: Invalid Input Handling

### TC-020: Multiple Decimal Points in Single Number
**Test Case ID:** TC-020  
**Test Description:** Verify that the calculator handles multiple decimal points appropriately  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "2"
2. Click on "." button
3. Click on digit "5"
4. Click on "." button (attempting second decimal point)
5. Click on digit "3"
**Expected Results:** Calculator should ignore the second decimal point or display an error

---

### TC-021: Multiple Operators in Sequence
**Test Case ID:** TC-021  
**Test Description:** Verify that the calculator handles multiple operators entered in sequence  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "+" operator
3. Click on "-" operator (without entering second number)
4. Click on digit "3"
5. Click on "=" button
**Expected Results:** Calculator should use the last operator entered (-) and display "2" (5-3=2)

---

### TC-022: Operator Without First Number
**Test Case ID:** TC-022  
**Test Description:** Verify that the calculator handles operator pressed before entering first number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on "+" operator (without entering a number first)
2. Click on digit "5"
3. Click on "=" button
**Expected Results:** Calculator should treat 0 as the first operand and display "5" (0+5=5) or handle appropriately

---

### TC-023: Equal Sign Without Operator
**Test Case ID:** TC-023  
**Test Description:** Verify that the calculator handles equal sign pressed without an operator  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "=" button (without entering an operator)
**Expected Results:** Display should remain "5" or show the same number

---

### TC-024: Clear Entry (CE) Functionality
**Test Case ID:** TC-024  
**Test Description:** Verify that the CE (Clear Entry) button clears the current entry  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on digit "6"
3. Click on "CE" button
**Expected Results:** Display shows "0" or clears the current entry

---

### TC-025: Clear Entry After Operation
**Test Case ID:** TC-025  
**Test Description:** Verify that CE button works correctly after performing an operation  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "+" operator
3. Click on digit "3"
4. Click on "=" button
5. Click on "CE" button
**Expected Results:** Display should clear to "0" or reset state

---

### TC-026: Backspace (←) Functionality
**Test Case ID:** TC-026  
**Test Description:** Verify that the backspace button removes the last entered digit  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on digit "2"
3. Click on digit "3"
4. Click on "←" button
**Expected Results:** Display shows "12" (last digit removed)

---

### TC-027: Percentage Operation
**Test Case ID:** TC-027  
**Test Description:** Verify that the percentage (%) button works correctly  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on digit "0"
3. Click on "%" button
**Expected Results:** Display shows "0.5" or "50%" (behavior may vary by implementation)

---

### TC-028: Percentage with Operation
**Test Case ID:** TC-028  
**Test Description:** Verify percentage calculation with an operation  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on digit "0"
3. Click on digit "0"
4. Click on "+" operator
5. Click on digit "1"
6. Click on digit "0"
7. Click on "%" button
8. Click on "=" button
**Expected Results:** Display shows "110" (100 + 10% of 100 = 110)

---

## Test Suite: Edge Cases and Boundary Values

### TC-029: Very Large Numbers
**Test Case ID:** TC-029  
**Test Description:** Verify that the calculator handles very large numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Enter a very large number (e.g., 999999999)
2. Click on "+" operator
3. Click on digit "1"
4. Click on "=" button
**Expected Results:** Display shows "1000000000" or handles overflow appropriately

---

### TC-030: Very Small Decimal Numbers
**Test Case ID:** TC-030  
**Test Description:** Verify that the calculator handles very small decimal numbers  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "0"
2. Click on "." button
3. Click on digit "0"
4. Click on digit "0"
5. Click on digit "0"
6. Click on digit "1"
7. Click on "+" operator
8. Click on digit "1"
9. Click on "=" button
**Expected Results:** Display shows "1.0001"

---

### TC-031: Negative Number Operations
**Test Case ID:** TC-031  
**Test Description:** Verify operations starting with negative number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on "-" button
2. Click on digit "5"
3. Click on "×" operator
4. Click on digit "2"
5. Click on "=" button
**Expected Results:** Display shows "-10"

---

### TC-032: Chaining Multiple Operations
**Test Case ID:** TC-032  
**Test Description:** Verify that the calculator correctly chains multiple operations  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "2"
2. Click on "+" operator
3. Click on digit "3"
4. Click on "=" button
5. Click on "×" operator
6. Click on digit "4"
7. Click on "=" button
**Expected Results:** Display shows "20" (5 × 4 = 20, using result from previous operation)

---

### TC-033: Decimal Point at Start
**Test Case ID:** TC-033  
**Test Description:** Verify that the calculator handles decimal point entered before a number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on "." button
2. Click on digit "5"
**Expected Results:** Display shows "0.5"

---

### TC-034: Zero as First Number
**Test Case ID:** TC-034  
**Test Description:** Verify operations with zero as the first number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "0"
2. Click on "+" operator
3. Click on digit "5"
4. Click on "=" button
**Expected Results:** Display shows "5"

---

### TC-035: Zero as Second Number
**Test Case ID:** TC-035  
**Test Description:** Verify operations with zero as the second number  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "+" operator
3. Click on digit "0"
4. Click on "=" button
**Expected Results:** Display shows "5"

---

## Test Suite: UI and User Experience

### TC-036: Display Update on Input
**Test Case ID:** TC-036  
**Test Description:** Verify that the display updates correctly as digits are entered  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "1"
2. Click on digit "2"
3. Click on digit "3"
**Expected Results:** Display shows "123" (updates incrementally: 1, then 12, then 123)

---

### TC-037: Operator Display
**Test Case ID:** TC-037  
**Test Description:** Verify that the selected operator is visually indicated (if supported)  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "+" operator
**Expected Results:** Operator is highlighted or visually indicated on the UI

---

### TC-038: Reset After Error
**Test Case ID:** TC-038  
**Test Description:** Verify that the calculator can be reset after an error (e.g., division by zero)  
**Preconditions:** Calculator is open and reset (display shows 0)  
**Test Steps:**
1. Click on digit "5"
2. Click on "÷" operator
3. Click on digit "0"
4. Click on "=" button (should show error)
5. Click on "CE" or clear button
6. Click on digit "2"
7. Click on "+" operator
8. Click on digit "3"
9. Click on "=" button
**Expected Results:** Calculator resets and performs new operation correctly, displaying "5"

---

## Summary

**Total Test Cases:** 38  
**Test Coverage:**
- Basic Arithmetic Operations: 15 test cases
- BODMAS (Order of Operations): 4 test cases
- Invalid Input Handling: 9 test cases
- Edge Cases and Boundary Values: 7 test cases
- UI and User Experience: 3 test cases

**Priority Levels:**
- **High Priority:** TC-001 to TC-015 (Basic operations), TC-014 (Division by zero), TC-016 to TC-018 (BODMAS)
- **Medium Priority:** TC-020 to TC-028 (Invalid inputs and special functions)
- **Low Priority:** TC-029 to TC-038 (Edge cases and UI)

---

**Notes:**
- Some test cases may need adjustment based on the actual calculator implementation
- BODMAS test cases assume the calculator evaluates expressions according to mathematical order of operations
- Division by zero behavior may vary (Error, Infinity, or NaN)
- Percentage function behavior may vary between implementations
- Test cases should be executed in a controlled test environment

