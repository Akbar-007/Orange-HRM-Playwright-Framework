class AddEmploye {
  constructor(page) {
    this.page = page;
    this.addButtonclk = page.getByRole('button', { name: 'Add' });
    this.empFullName = page.getByPlaceholder('First Name');
    this.empMiddleName = page.getByPlaceholder('Middle Name');
    this.empLastName = page.getByPlaceholder('Last Name');
    this.empId = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
  }

  async clickAddBtn() {
    await this.addButtonclk.click();
  }

  async fillFname(name) {
    await this.empFullName.fill(name);
  }

  async fillMidName(name) {
    await this.empMiddleName.fill(name);
  }

  async fillLastName(name) {
    await this.empLastName.fill(name);
  }

  async fillid(id) {
    await this.empId.fill(id);
  }

  async clkSave() {
    await this.saveBtn.click();
  }
}

module.exports = { AddEmploye };