Feature: Inventory

  Scenario: Add Backpack to Cart

    Given I am on the SauceDemo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page
    When I add product "Sauce Labs Backpack" to the cart
    Then cart badge should display "1"