# TypeScript with Playwright

Playwright end-to-end testing examples written in TypeScript.

## Requirements

- Node.js 18+
- npm

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Running tests

```bash
npx playwright test
```

Run a single file:

```bash
npx playwright test tests/01_example.spec.ts
```

View the HTML report:

```bash
npx playwright show-report
```

## Test files

| File | Description |
| --- | --- |
| `tests/01_example.spec.ts` | Basic page title assertion |
| `tests/02_multiple_browsers.spec.ts` | Multiple browser contexts (admin + viewer) |
| `tests/03_playwright_library.spec.ts` | Using the `playwright` library directly |
| `tests/04_playwright_live_test.spec.ts` | Live navigation test against demoqa.com |
| `tests/example.spec.ts` | Default Playwright example with navigation and link click |

## CI

GitHub Actions runs the suite on push and pull request — see `.github/workflows/playwright.yml`.
