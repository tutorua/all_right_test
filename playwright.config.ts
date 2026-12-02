import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

export const USER_NAME = process.env.USER || 'John Dow';
export const PASSWORD = process.env.PASSWORD || '12345';

export const uiBaseURL = process.env.UI_BASE_URL ?? 'https://www.saucedemo.com/';
export const apiBaseURL = process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com/';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 0 : 0,
  workers: process.env.CI ? 4 : 1,
  reporter: [
    ['line'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: false
      }
    ]
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    {
      name: 'ui',
      testMatch: ['**/*.ui.spec.ts', '**/e2e/**/*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: uiBaseURL,
        browserName: 'chromium'
      }
    },
    {
      name: 'api',
      testMatch: '**/*.api.spec.ts',
      use: {
        baseURL: apiBaseURL
      }
    }
  ]
});
