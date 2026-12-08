
import { test, expect } from '@playwright/test';

test('Verify network mocking with custom fruit data', async ({ page }) => {

  // Custom mock data
  const mockFruits = [
    { id: 101, name: 'mockApple' },
    { id: 102, name: 'mockMango' }
  ];

  // Intercept the API request
  await page.route('**/api/v1/fruits', async (route) => {

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockFruits)
    });

  });

  // Navigate to the application
  await page.goto('https://demo.playwright.dev/api-mocking/');

  // Verify mock data is displayed
  await expect(page.getByText('mockApple')).toBeVisible();
  await expect(page.getByText('mockMango')).toBeVisible();

});
