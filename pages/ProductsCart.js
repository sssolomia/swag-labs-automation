export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartButton = page.locator('.shopping_cart_link');
  }

  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  async addItemByIndex(index) {
    const item = this.inventoryItems.nth(index);
    const name = await item.locator('.inventory_item_name').innerText();
    await item.locator('button').click();
    return name;
  }
}