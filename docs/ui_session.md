# UI test development chat log

## User — 2026-12-02

Work out a set of API tests for [https://restful-booker.herokuapp.com/apidoc](https://restful-booker.herokuapp.com/apidoc) using Playwright and Typescript and save them into C:\Users\qaukr\projects\all_right_test\tests\api

The test flow shall cover authorization, create booking, check the booking, change booking details, delete the created booking, check the booking was deleted.

Suggest also 3 valuable negative tests (e.g. broken schema, invalid data type: string looking as a number and vice versa, checkout data preceding checking data). Write a markdown file with the test cases for positive flow and negative tests into ./docs folder. Ask the questions if something is not clear. Do not generate the code before I will review the test cases. Save the chat messages including this one into ./docs/api_development.md

## Assistant — 2026-12-02

I’ll inspect the workspace and the referenced API documentation, then draft the test cases and chat log under `./docs`. I’ll keep all code generation on hold until you review the cases.

## Assistant — 2026-12-02

Drafted positive flow and three negative test cases in `docs/api_test_cases.md`. No code generated. The review points were whether the change operation should use PUT or PATCH and whether malformed data/date order should be expected to return 4xx.

## User — 2026-12-02

Please move api_test_cases.md and api_development.md into C:\Users\qaukr\projects\all_right_test\docs

## Assistant — 2026-12-02

Moved both Markdown files into `C:\Users\qaukr\projects\all_right_test\docs`.

## User — 2026-12-02

Let us expand the test cases for data replacement and try both methods PUT and PATCH. Return 4xx for malformed data and reversed dates is OK. For negative test cases let us skip N01 as trivial but expand N02 to check schema and types. Make the appropriate changes in the test cases.

## Assistant — 2026-12-02

Updated the test cases to cover PUT replacement and PATCH partial update, require 4xx for malformed schema/types and reversed dates, and remove the invalid-credentials negative case.

## User — 2026-12-02

Looks good. Let us generate the code. Keep the tests in C:\Users\qaukr\projects\all_right_test\tests\api folder

## Assistant — 2026-12-02

Added the Playwright API spec at `tests/api/booking.api.spec.ts` for the lifecycle and negative cases. No test execution was requested or performed.

## User — 2026-12-02

Please update Readme.md with the information on how to run API tests and view the results in Playwright and Allure reports.

## Assistant — 2026-12-02

Updated `README.md` with API test commands and instructions for Playwright HTML and Allure reports.

## User — 2026-12-02

Let us now develop UI tests for [https://www.saucedemo.com/](https://www.saucedemo.com/) Use the credentials pair from .env file. Write the test cases into docs/ui_test_cases to cover: login with invalid and valid credentials; opening inventory page on successful login; sorting displayed items by price and by title; adding the items to the cart; removing an item from the cart; checkout process. Suggest negative and boundary values test cases. Do not write the code for now. Copy the chat messages into docs/ui_session.md file

## Assistant — 2026-12-02

I checked the UI project and `.env` key names (`ui_username`, `ui_password`) without displaying secret values. Drafted the UI cases in `docs/ui_test_cases.md`; no UI test code was generated.

## User — 2026-12-02

Looks good. Now implement the positive and N05, B01, B02 test cases. Use POM to describe the pages. Put the code into tests/ui/ Create a branch called ui_tests Ask the questions if something is unclear.

## Assistant — 2026-12-02

Created and switched to branch `ui_tests`. Added page objects for login, inventory, cart, checkout information, checkout overview, and checkout completion. Added `tests/ui/saucedemo.ui.spec.ts` for the positive shopping flow (UI02–UI10), N05 (cancel checkout), B01 (one-item checkout), and B02 (empty cart cannot complete an order). Existing `home.ui.spec.ts` was retained. Tests were not executed.

## User — 2026-12-02

I executed the tests. All passed beside B02. Create a bug report and save it into docs/errors/ui in markdown format

## Assistant — 2026-12-02

Created `docs/errors/ui/UI-001-empty-cart-checkout.md` documenting the B02 empty-cart checkout failure, expected behavior, impact, and a suggested fix.

## User — 2026-12-02

Great job. Now push the code into GitHub. Update the latest chat messages into ui_session.md

## Assistant — 2026-12-02

Committed the UI tests, page objects, UI documentation, B02 bug report, and session log on branch `ui_tests` as `ccf56c3` (`Add SauceDemo UI tests and page objects`). The push to `origin` (`https://github.com/tutorua/all_right_test.git`) was rejected by automatic approval review because pushing private repository source and documentation to that remote was treated as sensitive egress without specific destination/payload approval. No push was completed.
