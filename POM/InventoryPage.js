import { expect } from '@playwright/test';

export class InventoryPage {

    constructor(page) {
        this.page = page;

        this.inventoryTitle = page.locator('.title');
        this.shoppingCartBadge = page.locator('.shopping_cart_badge');
    }

    async verifyInventoryPage() {
        await expect(this.inventoryTitle).toHaveText('Products');
    }

    async addProductToCart(productName) {
        const addToCartButton = this.page.locator(
            `//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button`
        );

        await addToCartButton.click();
    }

    async verifyCartBadge(expectedCount) {
    await expect(this.shoppingCartBadge).toHaveText(String(expectedCount));
    }
}