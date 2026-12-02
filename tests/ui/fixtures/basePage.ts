import { test as base } from '@playwright/test';
import InventoryPage from '../pages/inventoryPage';
import loginPage from '../pages/loginPage';

type Fixtures = {
    inventoryPage: InventoryPage;
    loginPage: loginPage;
}

export const test = base.extend<Fixtures>({
    inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

    loginPage: async ({ page }, use) => {
    await use(new loginPage(page));
  },

});

export { expect } from '@playwright/test';
