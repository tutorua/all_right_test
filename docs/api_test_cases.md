# Restful Booker API test cases

**Status:** Revised draft for review. No Playwright/TypeScript test code has been generated.

**Base URL:** `https://restful-booker.herokuapp.com`

**Test approach:** Use Playwright `APIRequestContext` with TypeScript. Generate unique booking data per run and retain the created `bookingid` for all following requests. The API is a shared demo service, so each test must mutate and delete only a booking it created. The documented demo credentials are `admin` / `password123`; make them configurable for other environments.

## Positive end-to-end flow

| ID | Test case | Request / setup | Expected result |
|---|---|---|---|
| P01 | Obtain authorization token | `POST /auth` with JSON `{ "username": "admin", "password": "password123" }` | Success response with a non-empty `token` string. Retain it for protected calls. |
| P02 | Create a booking | `POST /booking`, JSON content type, with all fields: `firstname`, `lastname`, numeric `totalprice`, boolean `depositpaid`, `bookingdates.checkin`, `bookingdates.checkout`, and `additionalneeds`. Use valid ISO dates with checkout after checkin and unique names. | Success response with a positive numeric `bookingid` and a `booking` object matching all submitted values. Retain the ID and original payload. |
| P03 | Read the created booking | `GET /booking/{bookingid}` | `200`; response body exactly matches the booking values from P02, including nested dates. |
| P04 | Replace all booking details with PUT | `PUT /booking/{bookingid}` with `Cookie: token=<token>`, JSON content type and accept header, and a complete valid booking body. Change multiple fields and both dates from P02. | `200`; response contains the complete replacement representation and matches every field submitted in P04. |
| P05 | Verify PUT replacement persisted | `GET /booking/{bookingid}` | `200`; all fields match P04. Confirm the changed values replaced the prior values. |
| P06 | Partially change booking details with PATCH | `PATCH /booking/{bookingid}` with the same token cookie and a JSON body containing only a subset, e.g. `{ "firstname": "Updated-<unique>" }`. | `200`; response contains the full booking with the requested field changed. Other fields retain their P04 values. |
| P07 | Verify PATCH changed only selected fields | `GET /booking/{bookingid}` | `200`; `firstname` matches P06 and every omitted field still matches P04, including last name, price, deposit status, dates, and additional needs. |
| P08 | Delete the created booking | `DELETE /booking/{bookingid}` with `Cookie: token=<token>` | Successful delete (the documented implementation commonly returns `201`; assert the status specified by the API contract). |
| P09 | Verify deletion | `GET /booking/{bookingid}` | `404`. Do not require a specific error body unless documented. |

**Cleanup:** If an assertion fails after P02, still attempt to delete the booking in cleanup/finally logic. Do not mask the original failure with cleanup errors. P08/P09 remain explicit checks of the normal delete flow.

## Negative tests

| ID | Test case | Request / setup | Expected result |
|---|---|---|---|
| N01 | Reject malformed booking schema and invalid field types | Send separate invalid `POST /booking` requests using otherwise valid booking data. Include: (a) missing required top-level field such as `lastname`; (b) malformed nested shape, such as `bookingdates` as a string or missing `bookingdates.checkout`; (c) `totalprice: "250"` (numeric-looking string instead of number); (d) `firstname: 123` (number instead of string); (e) `depositpaid: "true"` (string instead of boolean). Treat these as data-driven variants within this test group. | Each request returns a 4xx response and does not create a booking. Check response is a client error; do not depend on a specific validation message unless the API documents it. If a variant unexpectedly returns success, capture its booking ID and delete it during cleanup. |
| N02 | Reject checkout earlier than check-in | `POST /booking` with all fields and valid types, but set `bookingdates.checkout` to a date earlier than `bookingdates.checkin`. | 4xx response and no booking creation. If the service returns a booking despite the expected rejection, capture its ID and delete it during cleanup. |

## Coverage and execution notes

- P04 exercises **PUT** as full replacement; P06 exercises **PATCH** as partial update. P07 explicitly verifies that PATCH preserves omitted fields.
- Authentication is required for PUT, PATCH, and DELETE. Use the token cookie returned by `/auth` for all three.
- Never hard-code a booking ID or delete a booking not created by the current test.
- Negative cases assert 4xx as the desired behavior. Capture and clean up any resource created if the API violates that expectation.
