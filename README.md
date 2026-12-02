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
