
import { test, expect } from '@playwright/test';

test('Verify API response data is displayed correctly in the UI', async ({ page, request }) => {

  // Step 1: Retrieve fruit data using an API request
  const apiResponse = await request.get(
    'https://demo.playwright.dev/api-mocking/api/v1/fruits'
  );

  expect(apiResponse.status()).toBe(200);

  const fruitData = await apiResponse.json();

  console.log('API Response:', fruitData);

  // Step 2: Intercept the UI request and use the API response
  await page.route('**/api/v1/fruits', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(fruitData)
    });
  });

  // Step 3: Open the fruit demo application
  await page.goto('https://demo.playwright.dev/api-mocking/');

  // Step 4: Verify API data is displayed in the UI
  for (const fruit of fruitData) {
    await expect(page.getByText(fruit.name, { exact: true })).toBeVisible();
  }

  console.log('API data successfully displayed in the UI');
});
