# UI-001: Empty cart can be checked out successfully

- **Status:** Open
- **Severity:** Medium
- **Area:** Cart / checkout
- **Reported:** 2026-12-02
- **Found by:** Playwright UI boundary test `B02: empty cart cannot complete an order`
- **Environment:** SauceDemo at `https://www.saucedemo.com/`; credentials supplied through the project's `.env`

## Summary

The empty-cart boundary test fails because the checkout flow appears to allow an order to be completed with no products in the cart. This permits an invalid order state and contradicts the expected behavior that an empty cart cannot be submitted.

## Preconditions

- User is logged in successfully.
- The shopping cart contains no products.

## Steps to reproduce

1. Open the cart without adding any products.
2. Confirm there are no cart items and no item-count badge.
3. Select **Checkout** if it is enabled.
4. Enter valid checkout information and continue.
5. If the order overview is shown, select **Finish**.

## Expected result

Checkout is unavailable for an empty cart, or the application prevents progression/submission and does not show a successful order confirmation.

## Actual result

The B02 test reaches a successful checkout confirmation after proceeding from an empty cart. The test fails when it expects the completion confirmation not to be present.

## Evidence

The failing assertion is in `tests/ui/saucedemo.ui.spec.ts`, test `B02: empty cart cannot complete an order`. The test first verifies the cart has zero items, then proceeds through checkout and expects the checkout completion confirmation to remain absent.

## Impact

Users can submit an order with no products selected, producing a misleading success state and potentially invalid order data.

## Suggested fix

Disable or hide **Checkout** when the cart is empty, and enforce the same non-empty-cart validation when advancing to order overview and completing checkout. UI restrictions should be backed by server-side validation.

## Retest

Repeat B02 after the fix. Verify that an empty cart cannot reach an order completion page and that a cart with at least one item can still complete checkout (B01).
