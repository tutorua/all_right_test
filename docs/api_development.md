# API test development chat log

## User — 2026-12-01

Work out a set of API tests for [https://restful-booker.herokuapp.com/apidoc](https://restful-booker.herokuapp.com/apidoc) using Playwright and Typescript and save them into C:\Users\qaukr\projects\all_right_test\tests\api

The test flow shall cover authorization, create booking, check the booking, change booking details, delete the created booking, check the booking was deleted.

Suggest also 3 valuable negative tests (e.g. broken schema, invalid data type: string looking as a number and vice versa, checkout data preceding checking data). Write a markdown file with the test cases for positive flow and negative tests into ./docs folder. Ask the questions if something is not clear. Do not generate the code before I will review the test cases. Save the chat messages including this one into ./docs/api_development.md

## Assistant — 2026-12-01

I’ll inspect the workspace and the referenced API documentation, then draft the test cases and chat log under `./docs`. I’ll keep all code generation on hold until you review the cases.

## Assistant — 2026-12-01

Drafted positive flow and three negative test cases in `docs/api_test_cases.md`. No code generated. The review points are whether the change operation should use full replacement (`PUT`) or partial update (`PATCH`), and whether malformed data / invalid date order should be treated as expected 4xx validation requirements because the public API docs may not guarantee them.

## User — 2026-12-01

Looks good. Let us generate the code. Keep the tests in C:\Users\qaukr\projects\all_right_test\tests\api folder

## Assistant — 2026-12-01

Added `tests/api/booking.api.spec.ts` with the authorization and booking lifecycle flow, testing both PUT replacement and PATCH partial update, plus malformed-schema/type and reversed-date negative cases. No test execution was requested or performed.
