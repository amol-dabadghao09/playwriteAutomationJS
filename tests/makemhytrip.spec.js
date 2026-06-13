import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/');
  await page.locator('section').filter({ hasText: 'Personal AccountMyBiz Account' }).locator('span').first().click();
  await page.getByRole('link', { name: 'Flights', exact: true }).click();
  await page.getByRole('textbox', { name: 'From DEL, Delhi Airport India' }).click();
  await page.getByRole('textbox', { name: 'From', exact: true }).fill('pune');
  await page.getByRole('option', { name: 'icon Pune PNQ Pune Airport 3' }).locator('span').first().click();
  await page.getByRole('textbox', { name: 'To BLR, Bengaluru' }).click();
  await page.getByRole('textbox', { name: 'To', exact: true }).fill('delhi');
  await page.getByText('New Delhi', { exact: true }).click();
  await page.getByLabel('Mon Oct 06').getByText('6').click();
  await page.getByText('Search').click();
  await page.close();
});