import { Locator, Page } from '@playwright/test';

export default class CartPage {
  readonly page: Page;
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('.cart_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async itemNames(): Promise<string[]> {
    return this.items.locator('.inventory_item_name').allTextContents();
  }

  async itemPrices(): Promise<number[]> {
    const priceTexts = await this.items.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((price) => Number(price.replace('$', '')));
  }

  async removeItem(productName: string): Promise<void> {
    const item = this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
