import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

/*test() defines a test, expect() makes assertions.
{ page } is a built-in fixture: a ready page in a fresh context.
toHaveTitle() is a web-first assertion, it auto-retries until the title matches or the timeout is hit.*/