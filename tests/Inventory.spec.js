import { test, expect } from '@playwright/test';
import { LoginPage } from '../POM/LoginPage.js';
import { InventoryPage } from '../POM/InventoryPage.js';
import dotenv from 'dotenv';

dotenv.config({ path: './utils/credentials.env' });

test('Login and Add Products to Cart', async ({ page }) => {

    // Create Page Objects
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Step 1: Open login page
    await loginPage.gotoLoginPage();

    // Step 2: Login
    await loginPage.login(
        process.env.SAUCE_USERNAME,
        process.env.SAUCE_PASSWORD
    );

    // Step 3: Verify inventory page
    await inventoryPage.verifyInventoryPage();

    // Step 4: Add first product
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Step 5: Add second product
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');

    // Step 6: Verify cart count
    await inventoryPage.verifyCartBadge(2);

});