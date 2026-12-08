
import { faker } from '@faker-js/faker';

export function generateBookingData() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  const totalPrice = faker.number.int({
    min: 1000,
    max: 10000
  });

  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 1);

  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + 5);

  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  return {
    firstname: firstName,
    lastname: lastName,
    totalprice: totalPrice,
    depositpaid: true,
    bookingdates: {
      checkin: formatDate(checkIn),
      checkout: formatDate(checkOut)
    },
    additionalneeds: 'Breakfast'
  };
}
