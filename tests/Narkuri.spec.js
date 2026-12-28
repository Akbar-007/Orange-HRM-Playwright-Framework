const { test, expect } = require('@playwright/test');

const { Narkuri } = require('../Pages/Narkuri.js');

const naukriData = require('../TestData/NarTestData.json');

naukriData.forEach((data) => {

  test(`multiple input ${data.email}`, async ({ page }) => {

    let nauLogin = new Narkuri(page);
    await nauLogin.navigationToNarkuri();
    await nauLogin.emailId(data.email);
    await nauLogin.enterPass(data.password);
    await nauLogin.clickLoginBtn();
    
  });
});