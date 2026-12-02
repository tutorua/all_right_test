# API-001: Invalid booking shapes return HTTP 500

**Status:** Open
**Severity:** Major
**Endpoint:** `POST /booking`
**Environment:** `https://restful-booker.herokuapp.com/`
**Observed:** 2026-12-02

## Summary

Booking requests with missing required fields or an invalid nested/property type return HTTP `500 Internal Server Error`. The API test contract expects malformed client input to be rejected with a `4xx` response, not an internal server error.

## Affected test cases

These four cases produced the same unexpected status and are tracked in this single report:

- Missing required `lastname` — HTTP `500`
- `bookingdates` supplied as a string instead of an object — HTTP `500`
- Missing required `bookingdates.checkout` — HTTP `500`
- `firstname` supplied as a number instead of a string — HTTP `500`

## Steps to reproduce

Send `POST /booking` with a valid booking payload, then submit each of the malformed variations listed above. For example:

```json
{
  "firstname": "Api-invalid",
  "totalprice": 250,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2030-05-10",
    "checkout": "2030-05-14"
  },
  "additionalneeds": "Breakfast"
}
```

The example omits the required `lastname`; the other cases use the normal booking shape with the specific invalid field/shape described above.

## Expected result

Each malformed request is rejected with a client-error response (`4xx`) and does not create a booking.

## Actual result

All four variations returned HTTP `500` during the Playwright API run. Response bodies were not asserted or captured by the test.

## Impact

Malformed client input is surfaced as a server failure rather than a controlled validation response. This makes client-error handling ambiguous and may obscure defects in request validation.

## Evidence

Reproduced by `npm run test:api` in `tests/api/booking.api.spec.ts`. The run failed in the `returns 4xx` assertion for each affected variation.
