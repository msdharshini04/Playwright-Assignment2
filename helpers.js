// utils/helpers.js
import { expect } from '@playwright/test';

// Open login page using baseURL
export async function openLoginPage(page) {
  await page.goto('/login');

  await expect(
    page.getByRole('heading', { name: /sign in to eventhub/i })
  ).toBeVisible();
}

// Get email field using placeholder
export function getEmailField(page) {
  return page.getByPlaceholder('you@email.com');
}