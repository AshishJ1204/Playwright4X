import { test, expect } from '@playwright/test'; // Ash: this is PW Client SDK

test('has title', async ({ page }) => {
  // Browser, Context -> page
  // this page in ({ page }) is a fixure which indicates that browser, context has given to you 
  // and page has been given to you automatically by PW so you can proceed
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
