
import { test, expect } from '@playwright/test';
import { generateBookingData } from '../utils/APIHelper';

const baseURL = 'https://restful-booker.herokuapp.com';

test('Create and retrieve booking using Faker data and APIHelper', async ({ request }) => {

  // Generate booking data using the reusable helper
  const bookingData = generateBookingData();

  console.log('Generated First Name:', bookingData.firstname);
  console.log('Generated Last Name:', bookingData.lastname);
  console.log('Generated Total Price:', bookingData.totalprice);

  // POST: Create a new booking
  const postResponse = await request.post(`${baseURL}/booking`, {
    data: bookingData
  });

  expect(postResponse.status()).toBe(200);
  expect(postResponse.statusText()).toBe('OK');
  expect(postResponse.headers()['content-type']).toContain('application/json');

  const postResult = await postResponse.json();
  const bookingId = postResult.bookingid;

  expect(bookingId).toBeTruthy();
  expect(postResult.booking).toMatchObject(bookingData);

  console.log('Generated Booking ID:', bookingId);

  // GET: Retrieve booking using first name and last name
  const getResponse = await request.get(`${baseURL}/booking`, {
    params: {
      firstname: bookingData.firstname,
      lastname: bookingData.lastname
    }
  });

  expect(getResponse.status()).toBe(200);
  expect(getResponse.statusText()).toBe('OK');

  const bookingList = await getResponse.json();

  expect(Array.isArray(bookingList)).toBeTruthy();

  const retrievedBookingIds = bookingList.map(
    (booking: { bookingid: number }) => booking.bookingid
  );

  console.log('Retrieved Booking IDs:', retrievedBookingIds);

  // Verify that the created booking is present in the GET response
  expect(retrievedBookingIds).toContain(bookingId);

  console.log('POST and GET booking validation successful');
});
