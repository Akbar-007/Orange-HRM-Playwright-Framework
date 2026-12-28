class Narkuri{
    constructor(page){
        this.page = page;
        this.narEmailId = page.getByPlaceholder("Enter Email ID / Username");
        this.narPass = page.getByPlaceholder("Enter Password");
        this.loginBtn = page.locator("//button[text()='Login']")

    }
    async navigationToNarkuri(){
        await this.page.goto("https://www.naukri.com/nlogin/login?URL=https://www.naukri.com/mnjuser/homepage")
    }
    async emailId(id){
        await this.narEmailId.fill(id)
    }
    async enterPass(pass){
        await this.narPass.fill(pass)
    }
    async clickLoginBtn(){
        await this.loginBtn.click();
    }

}
module.exports = {Narkuri};