Feature: Testing The Sauce demo page
  
  @loginHP
  Scenario Outline: Validating the login functionality of the sauce demo page
    Given I am on the sauce demo page
    When I login with <username> and <password>
    Then I should see the products page with the title <message>

    Examples:
      | username      | password         | message  |
      | standard_user | secret_sauce     | Products |

  @addToCartHP
  Scenario Outline: Validating the functionality of adding the product <productName> to the shopping cart
    Given I am on the sauce demo page
    When I login with <username> and <password>
    Then I should see the products page with the title <message>
    When I add the product <productName> to the cart
    Then the cart items should show 1 item
    When I open the cart page
    Then I should see the product name <productName> and price in the cart
    And I remove the product <productName> from the cart

    Examples:
      | username      | password         | message  | productName             |
      | standard_user | secret_sauce     | Products | Sauce Labs Backpack     |
      | standard_user | secret_sauce     | Products | Sauce Labs Bolt T-Shirt |
