const { chromium } = require('@playwright/test');
const { Narkuri } = require('../Pages/Narkuri.js');

describe('Naukri Login functionality', function () {
    let browser;
    let page;
    let nauLogin;

    this.timeout(30000);

    before('Open Chrome and goto URL', async function () {
        browser = await chromium.launch({ headless: false });
        page = await browser.newPage();
        nauLogin = new Narkuri(page);
        await nauLogin.navigationToNarkuri();
    });

    beforeEach('actions before test', function () {
        console.log('Before Test started');
    });

    it('Test Case 1 - Enter Email', async function () {
        await nauLogin.emailId('testuser1@gmail.com');
    });

    it('Test Case 2 - Enter Password', async function () {
        await nauLogin.enterPass('WrongPassword123');
    });

    it('Test Case 3 - Click Login', async function () {
        await nauLogin.clickLoginBtn();
    });

    afterEach('actions after test', function () {
        console.log('After Test finished');
    });

    after('Close Browser', async function () {
        await browser.close();
    });
});
