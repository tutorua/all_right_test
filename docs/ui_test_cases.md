# SauceDemo UI test cases

**Status:** Draft for review. No UI test code has been generated.

**Application:** [https://www.saucedemo.com/](https://www.saucedemo.com/)

**Credentials:** Use `ui_username` and `ui_password` from the repository `.env` file for successful login. Keep secret values out of test source, logs, and this document. The project currently loads dotenv in `playwright.config.ts`; the config computes `UI_BASE_URL` before calling `dotenv.config`, so environment values from `.env` may not be available to those earlier constants unless load order is corrected during implementation.

## Core positive and invalid-login flow

| ID | Test case | Steps / data | Expected result |
|---|---|---|---|
| UI01 | Reject invalid login | Open the login page; enter the configured `ui_username` with an incorrect password; submit. | Remain on login page, show an authentication error, and do not navigate to inventory. Avoid asserting the full error wording unless it is part of the chosen UI contract. |
| UI02 | Log in with configured credentials | Open login page; read username/password from `.env`; submit. | Login succeeds and navigates to `/inventory.html`; inventory heading and product list are visible. |
| UI03 | Sort inventory by title ascending | On inventory, choose `Name (A to Z)`. | Product names are displayed in ascending alphabetical order. |
| UI04 | Sort inventory by title descending | Choose `Name (Z to A)`. | Product names are displayed in descending alphabetical order. |
| UI05 | Sort inventory by price ascending | Choose `Price (low to high)`. | Prices are in ascending numeric order; the lowest-priced product appears first. |
| UI06 | Sort inventory by price descending | Choose `Price (high to low)`. | Prices are in descending numeric order; the highest-priced product appears first. |
| UI07 | Add multiple products to cart | Add at least two known products, such as Sauce Labs Backpack and Sauce Labs Bike Light. | Each selected product's button changes to `Remove`; cart badge shows the correct item count. |
| UI08 | Verify cart contents | Open the cart. | Cart displays exactly the selected products with matching names and prices; cart badge count matches. |
| UI09 | Remove an item from the cart | From the cart, remove one selected product. | That product disappears, the remaining item stays, and the cart badge count decreases accordingly (or is absent when the cart becomes empty). |
| UI10 | Complete checkout | With at least one item remaining, choose Checkout; enter first name, last name, and postal code; continue; review order; finish. | Checkout overview shows the expected item(s), item total, tax and total; Finish navigates to the completion page with a successful order confirmation. |

## Suggested negative and boundary cases

| ID | Category | Test case | Steps / data | Expected result |
|---|---|---|---|---|
| N01 | Negative | Invalid username | Submit an unknown username with any non-empty password. | Login is rejected with an error; no inventory access. |
| N02 | Negative | Invalid password | Submit the configured valid username with a deliberately incorrect password. (This also covers UI01 if duplicate coverage is undesirable.) | Login is rejected; no inventory access. |
| N03 | Negative | Empty login fields | Submit with both username and password blank. | Login is rejected; required-field validation is shown and no navigation occurs. |
| N04 | Negative | Missing checkout information | Add an item, begin checkout, leave one or more required fields blank, then continue. Exercise each missing field individually (first name, last name, postal code). | Checkout remains on the information step and identifies the missing required value. |
| N05 | Negative | Return to cart from checkout | Begin checkout, then choose Cancel. | Return to cart with selected items unchanged; no order is placed. |
| B01 | Boundary | One-item cart | Add exactly one item and complete checkout. | Badge/count and overview show one item; totals are consistent and order completes. |
| B02 | Boundary | Empty cart | Open cart without adding products, or remove the only item; attempt to start checkout if the UI exposes that action. | Cart is empty, badge is absent or zero, and no invalid order can be completed. Record actual behavior if checkout remains enabled for an empty cart. |
| B03 | Boundary | Single-character checkout values | Use one-character first/last names and a minimal plausible postal code accepted by the app. | Values are accepted and preserved through overview, or validation clearly indicates the applicable constraint. Avoid assuming a country-specific postal format without a product requirement. |
| B04 | Boundary | Equal-price sort tie | Sort price ascending or descending; compare the two products priced at `$15.99` (Bolt T-Shirt and Test.allTheThings T-Shirt (Red)). | Both appear adjacent in the correct price group; do not assert their relative order unless tie-breaking is specified. |
| B05 | Boundary | Sort after cart selection | Add one or more products, then change sort order and inspect the cart. | Sorting changes inventory display order only; selected products and cart count remain intact. |

## Notes for review

- UI03–UI06 treat each sort direction as a separate check so both values and direction are verified.
- UI10 expects the full checkout path: cart → checkout information → overview → finish → completion.
- The app has multiple built-in demo accounts with different behaviors. The positive path must use the credentials supplied in `.env`; an intentionally locked account should only be added as a separate negative case if its username is explicitly chosen for this environment.
- Some suggested cases overlap UI01/UI04; they may be implemented as distinct coverage or consolidated after review.
