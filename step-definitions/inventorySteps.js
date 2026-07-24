console.log("InventorySteps.js loaded");

import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../POM/LoginPage.js';
import { InventoryPage } from '../POM/InventoryPage.js';

Given('I am on the SauceDemo login page', async function () {
    const loginPage = new LoginPage(this.page);
    await loginPage.gotoLoginPage();
});

When(
    'I login with username {string} and password {string}',
    async function (username, password) {
        const loginPage = new LoginPage(this.page);
        await loginPage.login(username, password);
    }
);

Then('I should be on the inventory page', async function () {
    const inventoryPage = new InventoryPage(this.page);
    await inventoryPage.verifyInventoryPage();
});

When('I add product {string} to the cart', async function (productName) {
    const inventoryPage = new InventoryPage(this.page);
    await inventoryPage.addProductToCart(productName);
});

Then('cart badge should display {string}', async function (count) {
    const inventoryPage = new InventoryPage(this.page);
    await inventoryPage.verifyCartBadge(count);
});