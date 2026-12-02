# API-002: Booking endpoint accepts invalid payloads

**Status:** Open
**Severity:** Major
**Endpoint:** `POST /booking`
**Environment:** `https://restful-booker.herokuapp.com/`
**Observed:** 2026-12-02

## Summary

The booking endpoint accepts invalid values or semantically inconsistent booking dates and returns HTTP `200`. The API test contract expects these invalid requests to be rejected with a `4xx` response.

## Affected test cases

These three cases produced the same unexpected status and are tracked in this single report:

- `totalprice` supplied as the numeric-looking string `"250"` — HTTP `200`
- `depositpaid` supplied as the string `"true"` instead of a boolean — HTTP `200`
- `bookingdates.checkout` earlier than `bookingdates.checkin` — HTTP `200`

## Steps to reproduce

Send `POST /booking` with an otherwise valid booking body, changing one field at a time:

```json
{
  "firstname": "Api-invalid",
  "lastname": "Test",
  "totalprice": "250",
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2030-05-10",
    "checkout": "2030-05-14"
  },
  "additionalneeds": "Breakfast"
}
```

Repeat with `depositpaid` set to the string `"true"` (instead of the boolean `true`), and with a valid-type date range whose checkout date precedes its check-in date.

## Expected result

Each invalid request is rejected with a client-error response (`4xx`) and does not create a booking.

## Actual result

All three variations returned HTTP `200` during the Playwright API run. The test attempts cleanup when a successful response includes a numeric `bookingid`; cleanup success is not asserted.

## Impact

The service accepts data that violates the test contract for field types or date ordering. Clients may receive a successful response for a booking that is invalid according to those expectations.

## Evidence

Reproduced by `npm run test:api` in `tests/api/booking.api.spec.ts`. The run failed in the `returns 4xx` assertion for each affected variation.
