import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/ProductsCart';

test.describe('Swag Labs Autotests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Scenario A: Sorting & Product Selection', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    
    await inventoryPage.sortBy('hilo');

    const firstName = await inventoryPage.addItemByIndex(0);
    const count = await inventoryPage.inventoryItems.count();
    const lastName = await inventoryPage.addItemByIndex(count - 1);

    await inventoryPage.cartButton.click();

    await expect(page.locator('.cart_item')).toHaveCount(2);
    await expect(page.getByText(firstName)).toBeVisible();
    await expect(page.getByText(lastName)).toBeVisible();
  });

  test('Scenario B: Checkout Form Validation', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');

    await page.locator('[data-test="firstName"]').fill('Mia');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
  });

  test('Scenario C: UI Persistence', async ({ page }) => {
    const backpackAddBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await backpackAddBtn.click();

    const backpackRemoveBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await expect(backpackRemoveBtn).toBeVisible();

    await page.locator('#item_4_title_link').click();

    const detailsRemoveBtn = page.locator('[data-test="remove"]'); 
    await expect(detailsRemoveBtn).toHaveText('Remove');

    await detailsRemoveBtn.click();

    await page.locator('[data-test="back-to-products"]').click();

    await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toHaveText('Add to cart');
  });
});