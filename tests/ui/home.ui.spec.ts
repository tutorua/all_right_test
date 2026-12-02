import { test, expect } from './fixtures/basePage.js';
import { takeAndAttachScreenshot }  from './helpers/screenshot-helper.js';


test('home page loads successfully and has a title', async ({ page }, testInfo) => {
  await takeAndAttachScreenshot(page, testInfo, 'home-page');

  const page_title = process.env.UI_PAGE_TITLE ?? 'Swag Labs';
  const response = await page.goto('/');

  expect(response?.ok(), 'home page should return a successful response').toBe(true);
  await expect(page).toHaveTitle(page_title);
});
