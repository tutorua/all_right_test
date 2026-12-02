import { test, expect } from './fixtures/basePage';
import InventoryPage from './pages/inventoryPage';
import LoginPage from './pages/loginPage';

const productNames = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light'
};

function configuredCredential(name: 'ui_username' | 'ui_password'): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name} in the project .env file or process environment`);
  }
  return value;
}

async function signIn(
  loginPage: LoginPage,
  inventoryPage: InventoryPage
): Promise<void> {
  await loginPage.open();
  await loginPage.login(
    configuredCredential('ui_username'),
    configuredCredential('ui_password')
  );
  await expect(inventoryPage.page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.pageHeader).toBeVisible();
}

async function addSingleProduct(
  loginPage: LoginPage,
  inventoryPage: InventoryPage,
  productName: string
): Promise<void> {
  await signIn(loginPage, inventoryPage);
  await inventoryPage.addProductToCart(productName);
  await inventoryPage.openCart();
}

test.describe('SauceDemo shopping flow', () => {
  test('logs in, opens inventory, sorts items, manages the cart, and completes checkout', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage
  }) => {
    await signIn(loginPage, inventoryPage);
    await expect(inventoryPage.products).toHaveCount(6);

    await inventoryPage.sortBy('az');
    const namesAscending = await inventoryPage.productNames();
    expect(namesAscending).toEqual([...namesAscending].sort((a, b) => a.localeCompare(b)));

    await inventoryPage.sortBy('za');
    const namesDescending = await inventoryPage.productNames();
    expect(namesDescending).toEqual([...namesDescending].sort((a, b) => b.localeCompare(a)));

    await inventoryPage.sortBy('lohi');
    const pricesAscending = await inventoryPage.productPrices();
    expect(pricesAscending).toEqual([...pricesAscending].sort((a, b) => a - b));

    await inventoryPage.sortBy('hilo');
    const pricesDescending = await inventoryPage.productPrices();
    expect(pricesDescending).toEqual([...pricesDescending].sort((a, b) => b - a));

    await inventoryPage.addProductToCart(productNames.backpack);
    await inventoryPage.addProductToCart(productNames.bikeLight);
    await expect(inventoryPage.cartIcon).toContainText('2');
    await inventoryPage.openCart();

    await expect(cartPage.items).toHaveCount(2);
    expect(await cartPage.itemNames()).toEqual([productNames.backpack, productNames.bikeLight]);
    await cartPage.removeItem(productNames.bikeLight);
    await expect(cartPage.items).toHaveCount(1);
    expect(await cartPage.itemNames()).toEqual([productNames.backpack]);
    await expect(cartPage.cartBadge).toHaveText('1');

    await cartPage.checkout();
    await checkoutInfoPage.fillDetails('Alex', 'Tester', '10001');
    await checkoutInfoPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    expect(await checkoutOverviewPage.itemNames()).toEqual([productNames.backpack]);
    const prices = await checkoutOverviewPage.itemPrices();
    expect(prices).toHaveLength(1);
    const itemTotal = await checkoutOverviewPage.displayedAmount(checkoutOverviewPage.itemTotal);
    const tax = await checkoutOverviewPage.displayedAmount(checkoutOverviewPage.tax);
    const total = await checkoutOverviewPage.displayedAmount(checkoutOverviewPage.total);
    expect(itemTotal).toBeCloseTo(prices.reduce((sum, price) => sum + price, 0), 2);
    expect(total).toBeCloseTo(itemTotal + tax, 2);

    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutCompletePage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('N05: cancel checkout returns to the cart without changing selected products', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage
  }) => {
    await signIn(loginPage, inventoryPage);
    await inventoryPage.addProductToCart(productNames.backpack);
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await checkoutInfoPage.cancel();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.items).toHaveCount(1);
    expect(await cartPage.itemNames()).toEqual([productNames.backpack]);
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('B01: completes checkout with exactly one item', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage
  }) => {
    await addSingleProduct(loginPage, inventoryPage, productNames.backpack);
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.cartBadge).toHaveText('1');

    await cartPage.checkout();
    await checkoutInfoPage.fillDetails('A', 'B', '1');
    await checkoutInfoPage.continue();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.items).toHaveCount(1);
    expect(await checkoutOverviewPage.itemNames()).toEqual([productNames.backpack]);

    await checkoutOverviewPage.finish();
    await expect(checkoutCompletePage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('B02: empty cart cannot complete an order', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage
  }) => {
    await signIn(loginPage, inventoryPage);
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);

    // If the app leaves Checkout enabled for an empty cart, continue the flow to
    // ensure the empty cart cannot be turned into a completed order.
    if (await cartPage.checkoutButton.isVisible() && await cartPage.checkoutButton.isEnabled()) {
      await cartPage.checkout();
      await checkoutInfoPage.fillDetails('Empty', 'Cart', '00000');
      await checkoutInfoPage.continue();

      if (await page.getByRole('button', { name: 'Finish' }).isVisible()) {
        await expect(checkoutOverviewPage.items).toHaveCount(0);
        await checkoutOverviewPage.finish();
        await expect(checkoutCompletePage.confirmationHeader).toHaveCount(0);
      } else {
        await expect(checkoutInfoPage.errorMessage).toBeVisible();
      }
    } else {
      await expect(cartPage.checkoutButton).toBeDisabled();
    }
  });
});



