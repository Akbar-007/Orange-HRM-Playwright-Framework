const { test,expect } = require('@playwright/test');
const LoginPage = require('../Pages/LoginPage.js');
const { PimPage } = require('../Pages/PimPage.js');

test.beforeEach(async ({ page }) => {
  const loginpage = new LoginPage(page);
  await loginpage.navicatehrmLoginpage();
  await loginpage.login('Admin', 'admin123');
});

test('Search employee in PIM module', async ({ page }) => {
  const pimPage = new PimPage(page);
  await pimPage.openPim();
  await pimPage.enterEmpName('Mohamed Akbar');
  await pimPage.enterEmpId('0649');
  await pimPage.selectFulltimeStatus();
  await pimPage.selectPastEmployees();
  await pimPage.enterSupervisorName('ma');
  await pimPage.selectJobTitle();
  await pimPage.selectSubUnit();
  await pimPage.clickSearch();

  // Verify the search results state (replaces waitForTimeout)
  // Verify the persistent results header text (ignores the temporary toast popup)
  await expect(page.locator('span').filter({ hasText: 'No Records Found' })).toBeVisible();
});