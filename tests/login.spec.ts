import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { credentials } from '../utils/config';

test.describe('Login', () => {
  test('valid login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('invalid login shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.login('bad_user', 'wrong_pass');
    await expect(login.getError()).toBeVisible();
  });
});