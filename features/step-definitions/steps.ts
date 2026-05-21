import { Given, When, Then } from '@wdio/cucumber-framework';

import LoginPage from '../pageobjects/login.page.js';
import ProductsPage from '../pageobjects/products.page.ts';
import CartPage from '../pageobjects/cart.page.ts';


let productPrice = '';


Given(/^I am on the sauce demo page$/, async () => {
    await LoginPage.open()
});

When(/^I login with (\w+) and (.+)$/, async (username: string, password: string) => {
    await LoginPage.login(username, password)
});

Then(/^I should see the products page with the title (.*)$/, async (message: string) => {
    await expect(ProductsPage.productsTitle).toBeExisting();
    await expect(ProductsPage.productsTitle).toHaveText(expect.stringContaining(message));
});

When(/^I add the product (.*) to the cart$/, async (productNameInput: string) => {
    productPrice = await ProductsPage.getProductPrice(productNameInput);
    await ProductsPage.btnAddToCartDynamic(productNameInput).click();
});

When(/^I open the cart page$/, async () => {
    await ProductsPage.openCart();
});

When(/^I remove the product (.*) from the cart$/, async (productNameInput: string) => {
    await CartPage.btnRemoveProductDynamic(productNameInput).click();
});

Then(/^the cart items should show (\d+) item$/, async (count: string) => {
    await expect(ProductsPage.cartItems).toBeExisting();
    await expect(ProductsPage.cartItems).toHaveText(count.toString());
});

Then(/^I should see the product name (.*) and price in the cart$/, async (productNameInput: string) => {
    await expect(CartPage.firstCartItemName).toBeExisting();
    await expect(CartPage.firstCartItemName).toHaveText(expect.stringContaining(productNameInput));
    await expect(CartPage.firstCartItemPrice).toBeExisting();
    await expect(CartPage.firstCartItemPrice).toHaveText(expect.stringContaining(productPrice));
});

