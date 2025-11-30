Feature: Login Functionality
  As a user
  I want to login to the SauceDemo website
  So that I can access the products inventory

  Background:
    Given I am on the login page

  # ============================================
  # POSITIVE TEST CASES (Valid Credentials)
  # ============================================

  @positive @bdd
  Scenario: TC-001 - Successful login with standard_user credentials
    When I enter username "standard_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
    And I should see the "Products" title
    And the menu button should be visible

  @positive @bdd
  Scenario: TC-002 - Successful login with problem_user credentials
    When I enter username "problem_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
    And I should see the "Products" title

  @positive @bdd
  Scenario: TC-003 - Successful login with performance_glitch_user credentials
    When I enter username "performance_glitch_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
    And I should see the "Products" title

  @positive @bdd
  Scenario: TC-004 - Successful login with error_user credentials
    When I enter username "error_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
    And I should see the "Products" title

  @positive @bdd
  Scenario: TC-005 - Successful login with visual_user credentials
    When I enter username "visual_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
    And I should see the "Products" title

  @positive @bdd
  Scenario: TC-006 - Verify login form elements are present
    Then the username field should be visible
    And the password field should be visible
    And the login button should be visible
    And the login button should be enabled

  # ============================================
  # NEGATIVE TEST CASES (Invalid Credentials)
  # ============================================

  @negative @bdd
  Scenario: TC-007 - Login fails with invalid username
    When I enter username "invalid_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
    And the error message should contain "Username and password do not match"

  @negative @bdd
  Scenario: TC-008 - Login fails with invalid password
    When I enter username "standard_user"
    And I enter password "wrong_password"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
    And the error message should contain "Username and password do not match"

  @negative @bdd
  Scenario: TC-009 - Login fails with invalid username and password
    When I enter username "invalid_user"
    And I enter password "wrong_password"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  @negative @bdd
  Scenario: TC-010 - Login fails with locked out user account
    When I enter username "locked_out_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
    And the error message should contain "locked out"

  # ============================================
  # NEGATIVE TEST CASES (Empty Fields)
  # ============================================

  @negative @bdd
  Scenario: TC-011 - Login fails with empty username field
    When I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
    And the error message should contain "Username is required"

  @negative @bdd
  Scenario: TC-012 - Login fails with empty password field
    When I enter username "standard_user"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
    And the error message should contain "Password is required"

  @negative @bdd
  Scenario: TC-013 - Login fails with both username and password fields empty
    When I click the login button
    Then I should see an error message
    And I should remain on the login page

  @negative @bdd
  Scenario: TC-014 - Login fails with whitespace-only username
    When I enter username "   "
    And I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  @negative @bdd
  Scenario: TC-015 - Login fails with whitespace-only password
    When I enter username "standard_user"
    And I enter password "   "
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  # ============================================
  # ADDITIONAL EDGE CASES
  # ============================================

  @edge-case @bdd
  Scenario: TC-016 - Error message can be closed
    When I click the login button
    And I should see an error message
    When I close the error message
    Then the error message should not be visible

  @edge-case @bdd
  Scenario: TC-017 - Login fails with uppercase username (case sensitivity)
    When I enter username "STANDARD_USER"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  @edge-case @bdd
  Scenario: TC-018 - Login fails with uppercase password (case sensitivity)
    When I enter username "standard_user"
    And I enter password "SECRET_SAUCE"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  @security @bdd
  Scenario: TC-019 - SQL injection attempt is handled securely
    When I enter username "' OR '1'='1"
    And I enter password "' OR '1'='1"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  @security @bdd
  Scenario: TC-020 - XSS attempt is handled securely
    When I enter username "<script>alert('XSS')</script>"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

