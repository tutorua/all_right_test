import { Locator, Page } from '@playwright/test';

export default class CheckoutCompletePage {
  readonly page: Page;
  readonly confirmationHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.confirmationHeader = page.locator('.complete-header');
    this.backHomeButton = page.locator('#back-to-products');
  }
}
