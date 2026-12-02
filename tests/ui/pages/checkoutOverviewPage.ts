import { Locator, Page } from '@playwright/test';

export default class CheckoutOverviewPage {
  readonly page: Page;
  readonly items: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('.cart_item');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.locator('#finish');
    this.cancelButton = page.locator('#cancel');
  }

  async itemNames(): Promise<string[]> {
    return this.items.locator('.inventory_item_name').allTextContents();
  }

  async itemPrices(): Promise<number[]> {
    const priceTexts = await this.items.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((price) => Number(price.replace('$', '')));
  }

  async displayedAmount(locator: Locator): Promise<number> {
    const text = await locator.innerText();
    const match = text.match(/\$([\d.]+)/);
    if (!match) {
      throw new Error(`Could not read currency amount from: ${text}`);
    }
    return Number(match[1]);
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
