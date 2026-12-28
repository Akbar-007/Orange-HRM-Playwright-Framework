const { test, expect } = require('@playwright/test');
const LoginPage = require('../Pages/LoginPage');
const { PimPage } = require('../Pages/PimPage');
const { AddEmploye } = require('../Pages/AddEmploye');

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.navicatehrmLoginpage();
  await login.login('Admin', 'admin123');
});

test('Add new employee in PIM module', async ({ page }) => {
  const pimPage = new PimPage(page);
  const addEmploye = new AddEmploye(page);

  await pimPage.openPim();
  await addEmploye.clickAddBtn();
  await addEmploye.fillFname('Mohamed');
  await addEmploye.fillMidName('Akbar');
  await addEmploye.fillLastName('Test');
  await addEmploye.fillid(Date.now().toString().slice(-6));
  await addEmploye.clkSave();

  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible({ timeout: 20000 });
});