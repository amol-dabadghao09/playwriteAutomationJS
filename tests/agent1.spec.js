import { test, expect } from '@playwright/test';
import { login } from '../utils/utils.js';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  });

  test('Successful login', async ({ page }) => {
    // Perform login with valid credentials
    await login(page, 'Admin', 'admin123');
    // Validate the page URL after login
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  });

  test('Invalid credentials', async ({ page }) => {
    // Perform login with invalid credentials
    await login(page, 'Invalid', 'Invalid');
    // Assert that an error message appears
    await expect(page.locator('.oxd-alert-content-text')).toContainText('Invalid credentials');
    // Assert that the URL remains on the login page
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  });
});