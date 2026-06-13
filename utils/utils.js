/**
 * Helper function to perform login on the OrangeHRM demo site.
 * @param {Page} page - Playwright page object
 * @param {string} username - Username to enter
 * @param {string} password - Password to enter
 */
async function login(page, username, password) {
  // Fill username
  await page.fill('input[name="username"]', username);
  // Fill password
  await page.fill('input[name="password"]', password);
  // Click login button
  await page.click('button[type="submit"]');
}

export { login };