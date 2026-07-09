import { test, expect } from '@playwright/test';
import { openLoginPage, getEmailField } from '../utils/helpers';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

test('Config-based smoke test', async ({ page }) => {
  // Uses baseURL automatically
  await page.goto('/login');

  await expect(page).toHaveTitle(/EventHub/i);

  await expect(page.getByPlaceholder('you@email.com')).toBeVisible();

  await expect(
    page.getByRole('button', { name: /sign in/i })
  ).toBeVisible();
});

test('Compare page fixture and browser context', async ({ page, browser }) => {

  // ---------- Using page fixture ----------
  await openLoginPage(page);

  const emailField = getEmailField(page);
  await emailField.fill('beginner@sample.com');

  await expect(emailField).toHaveValue('beginner@sample.com');

  // ---------- New isolated browser context ----------
  const isolatedContext = await browser.newContext();
  const isolatedPage = await isolatedContext.newPage();

  await isolatedPage.goto(`${BASE_URL}/login`);

  await expect(
    isolatedPage.getByRole('heading', { name: /sign in to eventhub/i })
  ).toBeVisible();

  await expect(
    isolatedPage.getByPlaceholder('you@email.com')
  ).toHaveValue('');

  await isolatedContext.close();
});