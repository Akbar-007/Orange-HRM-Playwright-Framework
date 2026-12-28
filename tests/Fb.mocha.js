const {test,chromium} = require('@playwright/test')
const xlsx = require('xlsx')
const {expect} = require('chai')
const { Narkuri } = require('../Pages/Narkuri.js');

describe("TC_001 naukri data-driven using excel",function(){
    let login;
    let browser;
    let page;
    this.timeout(60000)
   //=> workbook=> excel => fetch sheet => row => colum(data).
   //Read the excel file => readFile() is method name
   const Workbook = xlsx.readFile('C://Akbar Playwright projects//Orange Hrm Framework//TestData//DEC Login.xlsx')
   //To fetch sheet=> metho name 'sheets()'
   const Sheet  = Workbook.Sheets['Login'];
   // convert string excel data into json => 'sheet_to_json()'
   const data = xlsx.utils.sheet_to_json(Sheet);

   before('TC_002 To open browser navicate url',async function(){
    browser = await chromium.launch({ headless: false });      
   })
   beforeEach('TC_003 To Login page ',async function(){
           page = await browser.newPage();
           login = new Narkuri(page);
   })

   data.forEach((user)=>{
    it(`TC_004 To enter User Details ${user.Username}`,async function(){
           await login.navigationToNarkuri();
           await login.emailId(user.Username);
           await login.enterPass(user.Password);
           await login.clickLoginBtn();
           
    })
    }); 

    it('TC_007 Fail with expect.fail', function () {
        expect.fail('Manually failed for Allure report');
    });

    it('TC_008 Fail with Mocha done()', function (done) {
        done(new Error('Manually failed using done()'));
    });

    it('TC_009 Fail with Mocha timeout', async function () {
        this.timeout(1000);
        await new Promise((resolve) => setTimeout(resolve, 2000));
    });


    // afterEach('TC_005', function(){
    //     console.log("Login success")
    // })
    afterEach('TC_005', async function () {
    console.log(`Test status: ${this.currentTest.state}`);
    if (page) {
        await page.close();
    }
});

    after('TC_006',async function(){
        await browser.close();
    })
    
   })




   

