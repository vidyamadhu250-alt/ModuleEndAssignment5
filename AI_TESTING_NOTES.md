
# Q4 - AI Test Engineering

## 1. Objective

Use AI assistance to generate and improve Playwright API automation tests. Review the generated code manually, identify potential issues and correct them.

## 2. AI Tool Used

ChatGPT

## 3. Prompt Engineering

Prompt used:

"Create a Playwright TypeScript API automation test using Faker to generate a random first name, last name and total price. Create a booking using a POST request to Restful Booker API. Retrieve the booking ID using GET request with first name and last name as query parameters. Validate the response and verify that the retrieved booking ID matches the created booking ID. Use a reusable APIHelper.ts utility file."

## 4. AI-Assisted Test Generation

AI assistance was used to develop:

- tests/fakerBooking.spec.ts
- utils/APIHelper.ts

The test generates dynamic booking data, creates a booking, retrieves matching booking IDs and validates the result.

## 5. Human Review and Correction

During manual review, an issue was identified in the initially generated test data utility.

Initial value:
- Minimum total price: 100

Assignment requirement:
- Minimum total price: 1000
- Maximum total price: 10000

Correction:

The minimum value was updated from 100 to 1000.

Corrected code:

```ts
const totalPrice = faker.number.int({
  min: 1000,
  max: 10000
});
```

This correction ensures that generated booking prices follow the assignment requirements.

## 6. Final Validation

The corrected Playwright test was executed successfully.

Validation included:

- Booking creation using POST.
- HTTP status and response validation.
- Dynamic booking ID extraction.
- Booking retrieval using query parameters.
- Verification of the retrieved booking ID.
- Successful Playwright HTML report generation.

## 7. Conclusion

AI assistance helped generate and structure the automation code. Manual review was performed to identify and correct an issue in the generated test data range. The corrected test was executed successfully.
