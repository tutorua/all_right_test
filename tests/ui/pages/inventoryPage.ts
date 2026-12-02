import { Locator, Page } from '@playwright/test';

export default class InventoryPage {
  readonly page: Page;
  readonly pageHeader: Locator;
  readonly cartIcon: Locator;
  readonly sortDropdown: Locator;
  readonly products: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeader = page.getByText('Products', { exact: true });
    this.cartIcon = page.locator('a.shopping_cart_link');
    this.sortDropdown = page.locator('select.product_sort_container');
    this.products = page.locator('.inventory_item');
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }

  async productNames(): Promise<string[]> {
    return this.products.locator('.inventory_item_name').allTextContents();
  }

  async productPrices(): Promise<number[]> {
    const priceTexts = await this.products.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((price) => Number(price.replace('$', '')));
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.products.filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromInventory(productName: string): Promise<void> {
    const product = this.products.filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }
}
