
import { test, expect } from '@playwright/test';

test('Verify API returns 404 for an invalid booking ID', async ({ request }) => {

  const response = await request.get(
    'https://restful-booker.herokuapp.com/booking/999999999'
  );

  console.log('Negative Test Status:', response.status());

  expect(response.status()).toBe(404);

  console.log('Negative API test passed: Invalid booking ID was not found');
});
