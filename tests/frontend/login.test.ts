import { expect, test } from '@playwright/test';

test.describe('SauceDemo login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('logs in with valid credentials', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/inventory\.html$/);
  });

  test('shows an error with invalid credentials', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toContainText(
      'Username and password do not match',
    );
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
