# Playwright Assessment — Exercise 1: Login Flow Automation

## Project Structure

```
playwright-assessment/
├── pages/
│   ├── LoginPage.ts       ← Page Object Model for the login screen
│   └── ProductsPage.ts    ← Page Object Model for the inventory/products screen
├── tests/
│   └── login.spec.ts      ← Test suite (happy path + two negative tests)
├── screenshots/           ← Created automatically on first run
├── playwright-report/     ← HTML report (generated after running tests)
├── playwright.config.ts   ← Playwright configuration
├── tsconfig.json          ← TypeScript configuration
└── package.json
```

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers (only needed once)
npx playwright install
```

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests on all browsers (headless) |
| `npm run test:chrome` | Run only on Chromium |
| `npm run test:headed` | Run with a visible browser window |
| `npm run test:debug` | Step through tests in Playwright Inspector |
| `npm run test:ui` | Open the interactive Playwright UI |
| `npm run report` | Open the last HTML report in your browser |

## Key Concepts Demonstrated

### 1. Page Object Model (POM)
Each page has its own class (`LoginPage`, `ProductsPage`) that owns all locators
and actions for that page. Tests call methods like `loginPage.loginAs(...)` — no
raw selectors in test files.

### 2. Selectors
- `[data-test="..."]` attributes — the most stable selectors (data attributes
  don't change with styling or copy changes)
- CSS class selectors used where data-test is unavailable

### 3. Assertions (`expect`)
```ts
await expect(page).toHaveURL(/.*inventory\.html/);   // URL check
await expect(locator).toHaveText("Products");         // exact text
await expect(locator).toBeVisible();                  // visibility
await expect(locator).toContainText("...");           // partial text
```

### 4. Screenshot
```ts
await page.screenshot({ path: "screenshots/successful-login.png", fullPage: true });
```

### 5. Reporting
Playwright's built-in HTML reporter (`playwright-report/`) shows:
- Pass/fail status per test and browser
- Attached screenshots, videos, and traces
- Step-by-step breakdown of each test

### 6. Multi-browser
`playwright.config.ts` defines three projects (Chromium, Firefox, WebKit) so
every test runs on all three with a single `npm test` command.

## Test Cases

| Test | Type | Description |
|---|---|---|
| `should log in successfully...` | ✅ Happy path | Validates the full login flow and takes a screenshot |
| `should show an error for invalid credentials` | ❌ Negative | Wrong password → error message appears |
| `should show a locked-out error` | ❌ Negative | Locked-out user → specific error message |
# Playwright
