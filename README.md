# Demo Web Shop – UI + API Automation

## Project overview
Automated tests for <https://demowebshop.tricentis.com/> (UI) and <https://jsonplaceholder.typicode.com/users> (API).

| Part | Scope | Tool |
|------|-------|------|
| A – UI | Q1 invalid login, Q2 register + add to cart, Q3 search → checkout E2E | Playwright + Page Object Model (TypeScript) |
| B – GitHub | One branch per question, merged to `main`, incremental commits | Git / GitHub |
| C – API | GET all users, GET one user, PUT update user | Postman collection run with Newman |

## Tech stack
Node.js 18+, Playwright (TypeScript), allure-playwright, Postman, Newman (+ htmlextra and Allure reporters), Allure CLI (**needs Java 8+ installed**).

## Project structure
```
pages/        Page objects (Base, Login, Register, Category, SearchResults, Product, Cart, Checkout, OrderDetails)
tests/        q1-invalid-login / q2-register-add-to-cart / q3-search-checkout-e2e specs
utils/        test data generators + screenshot helper
scripts/      runners that execute tests AND always generate reports
api-tests/    Postman collection (DemoWebShop-Users.postman_collection.json)
```

## Setup
```bash
git clone <your-repo-url>
cd demo-web-shop-automation
npm install
npm run install:browsers      # downloads Chromium for Playwright
java -version                 # Allure CLI needs Java
```

## Run UI tests
| Goal | Command |
|------|---------|
| Q1 only | `npm run test:q1` |
| Q2 only | `npm run test:q2` |
| Q3 only | `npm run test:q3` |
| All three, sequentially (q1 → q2 → q3) | `npm run test:ui` |

Each scenario is independent: Q2 and Q3 register their own unique user, so they don't rely on Q1/Q2.

## Run API tests (Newman)
```bash
npm run test:api
# or directly:
npx newman run api-tests/DemoWebShop-Users.postman_collection.json
```

## Run everything (UI + API)
```bash
npm run test:all
```

## Reports (generated automatically after every run)
| Report | Location | Open with |
|--------|----------|-----------|
| UI – Allure | `allure-report/ui` | `npm run report:ui:open` |
| UI – Playwright HTML | `playwright-report/` | `npm run report:html:open` |
| API – Allure | `allure-report/api` | `npm run report:api:open` |
| API – HTML (htmlextra) | `reports/api/api-report.html` | open in a browser |

Screenshots: every UI test attaches full-page screenshots at key steps (plus an automatic end-of-test screenshot) to both the Allure and HTML reports.

> Always run via the `npm run test:*` scripts – they clean old results, run the tests and generate the reports even when tests fail. Running `npx playwright test` directly skips Allure generation.

## API test notes
1. `GET /users` – validates status 200, non-empty array, user info, and `id`/`name`/`email` on every user; picks a random user and saves its ID in the collection variable `userId`.
2. `GET /users/{{userId}}` – confirms the saved ID resolves.
3. `PUT /users/{{userId}}` – pre-request script generates dynamic `name`, `email`, `company.name` (Postman `$random*` variables). The rest of the user object is sent unchanged so `phone` is present in the response. Validates status, returned `id`, non-empty `phone`, and updated `name` (plus email/company.name).
JSONPlaceholder is a fake API: the PUT response echoes your body, nothing is persisted.
