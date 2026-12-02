# all_right_test

Playwright test framework with separate UI and API projects.

## Setup

Install Node.js and project dependencies:

```powershell
npm install
```

The API project targets `https://restful-booker.herokuapp.com/` by default. Set `API_BASE_URL` if you need to target another environment. The booking tests use the demo credentials by default; optionally override them with `RESTFUL_BOOKER_USERNAME` and `RESTFUL_BOOKER_PASSWORD`.

```powershell
$env:API_BASE_URL = "https://restful-booker.herokuapp.com/"
$env:RESTFUL_BOOKER_USERNAME = "admin"
$env:RESTFUL_BOOKER_PASSWORD = "password123"
```

## Run API tests

Run the API project, including the booking lifecycle and negative payload cases:

```powershell
npm run test:api
```

To run only the booking API spec:

```powershell
npx playwright test --project=api tests/api/booking.api.spec.ts
```

The default test run writes Playwright execution output to the terminal and Allure result files to `allure-results/`.

## View the Playwright HTML report

Generate an HTML report for the API project and open it in a browser:

```powershell
npx playwright test --project=api --reporter=html
npx playwright show-report
```

The HTML report is written to `playwright-report/`. The first command reruns the API tests with Playwright's HTML reporter.

## View the Allure report

Run the tests with the configured reporters to populate `allure-results/`, then generate and open the Allure HTML report:

```powershell
npm run test:api
npm run test:report
npm run test:report:open
```

`npm run test:report` generates the report in `allure-report/`. `npm run test:report:open` serves that generated report locally.

## Other useful commands

```powershell
npm run test:ui
npm test
npm run typecheck
```

The UI project uses `UI_BASE_URL` (default `https://www.saucedemo.com/`). The API test cases are documented in [docs/api_test_cases.md](docs/api_test_cases.md).

## Latest API test results

The latest `npm run test:api` run completed with **1 passed and 7 failed**. The booking lifecycle test passed. Four malformed booking requests returned HTTP `500` instead of the expected `4xx`; three invalid type/date requests returned HTTP `200` instead of the expected `4xx`.

- [API-001: Invalid booking shapes return HTTP 500](docs/errors/api/API-001-booking-invalid-shapes-return-500.md)
- [API-002: Booking endpoint accepts invalid payloads](docs/errors/api/API-002-booking-accepts-invalid-payloads.md)
