## Playwright JS Framework

Introduction : This is UI + API test framework for SauceDemo
and Restful Booker, built with Playwright and JavaScript.

## Tech stack
Playwright Test, JavaScript, dotenv, GitHub Actions

## Project structure
pages/        → page objects (one class per page)
fixtures/     → pages.js: custom fixtures that create the page objects and
                give them to tests, so tests don't need "new LoginPage(page)".
tests/        → auth.setup.js for storing browser session by logging in once, login.spec.js for checking login UI scenarios 
                shop.spec.js for UI workflow tests, smoke.spec.js to test initial run and tags, api.spec.js contains api tests.       
utils/        → contais the apiHelpers for token and booking id generation
test-data/    → data for negative login tests
.github/workflows/ → added triggers and reporters 

## Setup
1. git clone ...
2. npm ci
3. npx playwright install
4. Copy .env.example to .env and fill in the values

## How to run
npx playwright test                  → all tests
npx playwright test --grep "@smoke" , npx playwright test --grep "@regression", npx playwright test --grep "@api"
npx playwright test --reporter=list

## Key features
- **Page Object Model** – each page (Login, Inventory, Cart, Checkout) is a class
  with its own locators and actions, so tests stay short and readable.
- **Custom fixtures** – page objects are created once in `fixtures/pages.js` and
  passed into tests automatically.
- **Log in once (storageState)** – a setup project logs in and saves the session
  to `.auth/user.json`; all other tests reuse it, which saves time on every test.
- **Data-driven tests** – invalid login scenarios are read from
  `test-data/users.json` and looped into separate tests.
- **API tests** – Restful Booker CRUD tests with reusable helpers
  (`getToken`, `createBooking`), token generated once in `beforeAll`,
  plus negative tests.
- **Tags** – `@smoke`, `@regression`, `@api` to run subsets with `--grep`.
- **Reports and debugging** – list, HTML and JUnit reports; screenshot, video
  and trace kept on failure.
- **Secure config** – URLs and credentials come from `.env` locally and
  GitHub Secrets in CI; nothing is hard-coded.

## CI
Tests run on GitHub Actions on every pull request and push to `main`, every night
at 2:00 AM IST (cron), and on demand with the "Run workflow" button.
Credentials are passed from GitHub Secrets. The HTML report and test results
(JUnit, screenshots, videos, traces) are uploaded as artifacts on every run.
`main` is protected: changes go through a pull request, and the PR can't be
merged until the `test` check passes.
