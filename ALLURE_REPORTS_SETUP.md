# Allure Reports Setup for Playwright

Step-by-step guide to add Allure reporting to this Playwright project.

## Prerequisites

- Node.js and npm installed
- Java 8+ installed (required by the Allure command-line tool)

Verify Java:

```bash
java -version
```

## 1. Install the Allure packages

Install the Playwright reporter and the Allure command-line tool as dev dependencies:

```bash
npm install -D allure-playwright allure-commandline
```

> Important: install `allure-commandline`, NOT `allure`.
> The `allure` package (v3) has a different CLI and will break `allure serve <dir>`.

## 2. Configure the reporter

In `playwright.config.ts`, set the reporter to `allure-playwright`:

```ts
export default defineConfig({
  // ...
  reporter: 'allure-playwright',
  // ...
});
```

## 3. Run tests

Each run writes raw results into the `allure-results/` folder:

```bash
npx playwright test
```

## 4. Clean old results (recommended)

`allure-results` is never cleared automatically, so stale failures from earlier
runs will still show up. Clear it before each run:

```bash
# Windows PowerShell
Remove-Item -Recurse -Force allure-results

# macOS / Linux
rm -rf allure-results
```

## 5. Generate the HTML report

```bash
npx allure generate allure-results -o allure-report --clean
```

The report is written to the `allure-report/` folder.

## 6. Open the report

Serve the results directly (auto-generates and opens in a browser):

```bash
npx allure serve allure-results
```

Or open a previously generated report:

```bash
npx allure open allure-report
```

## Reliable option: single-file report (no server needed)

If `allure serve` / `allure open` shows **"500 Failed to fetch"**, it means the
browser cannot reach the Allure server (the server stopped, the tab lost the
connection, or the static report is being opened without a server). Generate a
self-contained report that embeds all data in `index.html`:

```bash
npx allure generate allure-results -o allure-report --single-file --clean
```

Then just double-click `allure-report/index.html` (or open it in a browser).
Because everything is inlined, there are no fetches and no server is required.

## Optional: npm scripts

Add these to `package.json` for convenience:

```json
{
  "scripts": {
    "test": "playwright test",
    "allure:generate": "allure generate allure-results -o allure-report --clean",
    "allure:open": "allure open allure-report",
    "allure:serve": "allure serve allure-results"
  }
}
```

Then run:

```bash
npm run allure:generate
npm run allure:open
```

## Optional: ignore generated folders

Add to `.gitignore`:

```gitignore
allure-results/
allure-report/
```

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `allure serve` errors / unknown command | The v3 `allure` package is installed | `npm uninstall allure commandline` then `npm install -D allure-commandline` |
| Report shows old failures | `allure-results` not cleared | Delete `allure-results/` before running tests |
| Right pane shows **500 Failed to fetch** | Allure server not running / tab lost connection | Keep `allure serve` terminal open, refresh; or use `--single-file` and open `index.html` |
| `JAVA_HOME` / java not found | Java missing | Install Java 8+ and ensure `java -version` works |
| Report is empty | Reporter not configured | Set `reporter: 'allure-playwright'` in `playwright.config.ts` |
