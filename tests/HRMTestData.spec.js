const { test, expect } = require('@playwright/test');
const testData = require('../TestData/TestCreds.json');
const LoginPage = require('../Pages/LoginPage');

testData.forEach((data) => {
  test(`Login HRM Multiple creds ${data.username} and ${data.password}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navicatehrmLoginpage();
    await loginPage.login(data.username, data.password);
  });
});