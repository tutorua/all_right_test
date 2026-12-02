# all_right_test

Test task for AQA at All Rright

## Playwright test framework

This repository contains separate Playwright projects for UI/E2E and API smoke tests. UI tests can use the `*.ui.spec.ts` naming convention or live under `tests/e2e/`. Configure the application URLs before running tests:

```powershell
$env:UI_BASE_URL = "http://localhost:3000"
$env:API_BASE_URL = "http://localhost:3000"
$env:API_HEALTH_PATH = "/health"
```

## Installation and usage:

0. Install VS Code; VS Code Playwright Test by MS
1. cd into the projects folder
2. Clone the source code from Git
3. cd into the project
4. Install Node JS
5. Install dependencies and the browsers:

```bash
npm install
npm init playwright@latest
npm install @playwright/test
npm install dotenv
```

6. Install Java (e.g. RedHat Open JDK)
7. Install Allure reports for Playwrighrt (follow https://allurereport.org/docs/playwright/ )
8. Check the parameters (environment, devices, browsers, etc.) in playwright.config.ts
9. Run the tests
10. Open the reports:
```bash
npx playwright show-report
```


Run the suites and check TypeScript:

```powershell
npm run test:ui
npm run test:api
npm test
npm run typecheck
```

The UI smoke test checks that `/` responds successfully and has a non-empty page title. The API smoke test checks that `API_HEALTH_PATH` (default `/ping`) responds successfully. Start the application/API separately before running the relevant tests.

Playwright writes Allure results to `allure-results/`. Generate and open the HTML report with:

```powershell
npm run test:report
npm run test:report:open
```



## Allure report:

    Open the terminal;
    cd to the project folder and enter the commands:
```powershell
allure generate allure-results -o allure-report --clean
```
    and
```powershell
    allure serve allure-results
```

## Playwright report:

```powershell
    npx playwright show-report
```



See [docs/plan.md](docs/plan.md) for implementation decisions and completed phases, and [docs/session.md](docs/session.md) for the session transcript.
