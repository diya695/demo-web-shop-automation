import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { invalidUser } from '../utils/testData';
import { snap } from '../utils/screenshot';

test('Q1 - Invalid login shows error and user is not logged in', async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();
  await snap(page, '01-login-page');

  await login.login(invalidUser.email, invalidUser.password);
  await snap(page, '02-after-invalid-login');

  await expect(login.errorSummary).toContainText('Login was unsuccessful');
  await expect(login.errorSummary).toContainText('No customer account found');

  // not logged in
  await expect(login.loginLink).toBeVisible();
  await expect(login.logoutLink).toHaveCount(0);
});
