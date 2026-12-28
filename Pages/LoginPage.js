const BaseClass = require('../BasePage/BaseClass.js');

class LoginPage extends BaseClass {
    constructor(page) {
        super(page);
        this.userName = "//input[@name='username']";
        this.password = "//input[@name='password']";
        this.clikBtn = "//button[normalize-space()='Login']";
        this.dashBoard = "//h6[text()='Dashboard']";
    }

    async navicatehrmLoginpage() {
        await this.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await this.expectVisible(this.userName);
    }

    async login(username, password) {
        await this.fillInput(this.userName, username);
        await this.fillInput(this.password, password);
        await this.clickBtn(this.clikBtn);
        // await this.page.pause();
    }
    async dashBoardisVisible() {
  const dashboardVisible = await this.expectVisible(this.dashboard);
  console.log(dashboardVisible);
  return dashboardVisible;
}
    
}

module.exports = LoginPage;