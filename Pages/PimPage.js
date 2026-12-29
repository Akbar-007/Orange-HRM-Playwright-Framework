
const BaseClass = require("../BasePage/BaseClass");

class PimPage extends BaseClass {
  constructor(page) {
    super(page);
    this.pimLink = page.getByRole('link', { name: 'PIM' });
    this.empNameInput = page.getByPlaceholder('Type for hints...').first();
    this.empIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    //employee status dropdown and option
    this.empStatusDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Employment Status' }).locator('.oxd-select-text');
   this.fullTimeOption = page.getByRole('option', { name: 'Full-Time Contract', exact: true });
    //Include dropdown
    this.includeDropdown = page.locator('.oxd-input-group').filter({hasText: 'Include'}).locator('.oxd-select-text');
    this.pastEmployeesOption = page.getByRole('option', { name: 'Past Employees Only' });
    // Supervisor Name input field
    this.supervisorNameInput = page.locator('.oxd-input-group').filter({hasText:'Supervisor Name'}).locator('input');
    // Job Title dropdown and option
    this.jobTitleDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Job Title' }).locator('.oxd-select-text');
    this.jobTitleOption = page.getByRole('option', { name: 'QA Engineer', exact: true });

    // Sub Unit dropdown and option
    this.subUnitDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Sub Unit' }).locator('.oxd-select-text');
    this.subUnitOption = page.getByRole('option', { name: 'Quality Assurance' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async openPim() {
    await this.pimLink.click();
  }

  async enterEmpName(name) {
    await this.empNameInput.fill(name);
  }

  async enterEmpId(id) {
    await this.empIdInput.fill(id);
  }

  async selectFulltimeStatus() {
    await this.empStatusDropdown.click();
    await this.fullTimeOption.click();
  }
  async selectPastEmployees() {
  await this.includeDropdown.click();
  await this.pastEmployeesOption.click();
}
 async enterSupervisorName(name) {
    await this.supervisorNameInput.fill(name);
    await this.page.getByRole('option').filter({ hasNotText: 'Searching' }).first().click();
  }
 async selectJobTitle() {
    await this.jobTitleDropdown.click();
    await this.jobTitleOption.click();
  }
  async selectSubUnit() {
    await this.subUnitDropdown.click();
    await this.subUnitOption.click();
  }
  async clickSearch() {
  await this.searchButton.click();
}
  
}

module.exports = { PimPage };

