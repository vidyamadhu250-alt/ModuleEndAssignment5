
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

test('Verify booking creation, retrieval and deletion using API chaining', async ({ request }) => {

  // Step 1: Create a booking
  const bookingData = {
    firstname: 'Script',
    lastname: 'Execute',
    totalprice: 1200,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-01-10',
      checkout: '2026-01-15'
    },
    additionalneeds: 'Breakfast'
  };

  const createResponse = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: bookingData
    }
  );

  expect(createResponse.status()).toBe(200);

  const createResult = await createResponse.json();

  // Extract booking ID
  const bookingId = createResult.bookingid;

  expect(bookingId).toBeTruthy();

  console.log('Generated Booking ID:', bookingId);

  // Step 2: Retrieve booking details
  const getResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(getResponse.status()).toBe(200);

  const bookingDetails = await getResponse.json();

  expect(bookingDetails.firstname).toBe('Script');
  expect(bookingDetails.lastname).toBe('Execute');
  expect(bookingDetails.totalprice).toBe(1200);
  expect(bookingDetails.bookingdates.checkin).toBe('2026-01-10');

  console.log('Booking details retrieved successfully');

  // Step 3: Generate authentication token
  const authResponse = await request.post(
    'https://restful-booker.herokuapp.com/auth',
    {
      data: {
        username: process.env.BOOKER_USERNAME,
        password: process.env.BOOKER_PASSWORD
      }
    }
  );

  expect(authResponse.status()).toBe(200);

  const authResult = await authResponse.json();

console.log('Authentication response:', authResult);

const token = authResult.token;

  expect(token).toBeTruthy();

  console.log('Authentication token generated successfully');

  // Step 4: Delete the booking
  const deleteResponse = await request.delete(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        Cookie: `token=${token}`
      }
    }
  );

  expect(deleteResponse.status()).toBe(201);

  console.log('Booking deleted successfully');

  // Step 5: Verify booking deletion
  const verifyResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(verifyResponse.status()).toBe(404);

  console.log('Booking deletion verified successfully');

});
