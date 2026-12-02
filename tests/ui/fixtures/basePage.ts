import { test as base } from '@playwright/test';
import CartPage from '../pages/cartPage';
import CheckoutCompletePage from '../pages/checkoutCompletePage';
import CheckoutInfoPage from '../pages/checkoutInfoPage';
import CheckoutOverviewPage from '../pages/checkoutOverviewPage';
import InventoryPage from '../pages/inventoryPage';
import LoginPage from '../pages/loginPage';

type Fixtures = {
  cartPage: CartPage;
  checkoutCompletePage: CheckoutCompletePage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutCompletePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
  checkoutInfoPage: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page))
});

export { expect } from '@playwright/test';
