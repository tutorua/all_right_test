import { expect, test } from '@playwright/test';

test('health endpoint returns a successful response', async ({ request }) => {
  const healthPath = process.env.API_HEALTH_PATH ?? '/ping';
  const response = await request.get(healthPath);

  expect(response.ok(), `GET ${healthPath} should return a successful response`).toBe(true);
});
