const { chromium, expect } = require('@playwright/test');

class BaseClass {
    constructor(page) {
        this.page = page;
    }

    async ChromeBrowser() {
        const browser = await chromium.launch({ headless: false });
        const context = await browser.newContext();
        this.page = await context.newPage();
    }

    async CloseBrowser() {
        await this.page.close();
    }

    async goto(url) {
        await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    }

    async fillInput(locator, value) {
        await this.page.locator(locator).fill(value);
    }

    async clickBtn(locator) {
        await this.page.locator(locator).click();
    }

    async pageTitle() {
        let title = await this.page.title();
        console.log(title);
    }

    async hover(locator) {
        await this.page.locator(locator).hover();
    }

    async doubleclick(locator) {
        await this.page.locator(locator).dblclick();
    }

    async drapAndDrop(source, destination) {
        await this.page.dragAndDrop(source, destination);
    }

    async visible(locator) {
        return await this.page.locator(locator).isVisible();
    }

    async wait() {
        await this.page.waitForTimeout(4000);
    }

    async goBack() {
        await this.page.goBack();
    }

    async goForward() {
        await this.page.goForward();
    }

    async getByplaceholder(text) {
        return this.page.getByPlaceholder(text);
    }

    async getByRole(role) {
        return this.page.getByRole(role);
    }

    async getByLabel(text) {
        return this.page.getByLabel(text);
    }

    async acceptAlert() {
        this.page.once("dialog", dialog => dialog.accept());
    }

    async dismissAlert() {
        this.page.once("dialog", dialog => dialog.dismiss());
    }

    async fullPageScreenshot(name) {
        await this.page.screenshot({ path: "Screenshots/" + name + ".png", fullPage: true });
    }

    async homePageScreenshot(name) {
        await this.page.screenshot({ path: "Screenshots/" + name + ".png" });
    }

    async particularElementScreenshot(locator, name) {
        await this.page.locator(locator).screenshot({ path: "Screenshots/" + name + ".png" });
    }

    async dragTo(source, destination) {
        let src = this.page.locator(source);
        let dest = this.page.locator(destination);
        await src.dragTo(dest);
    }

    async rightClick(locator) {
        await this.page.locator(locator).click({ button: "right" });
    }

    async Key(key) {
        await this.page.keyboard.press(key);
    }

    async typeText(text) {
        await this.page.keyboard.type(text);
    }

    async Down() {
        await this.page.keyboard.press("ArrowDown");
    }

    async Up() {
        await this.page.keyboard.press("ArrowUp");
    }

    async Left() {
        await this.page.keyboard.press("ArrowLeft");
    }

    async Right() {
        await this.page.keyboard.press("ArrowRight");
    }

    async copy() {
        await this.page.keyboard.press("Control+C");
    }

    async paste() {
        await this.page.keyboard.press("Control+V");
    }

    async enter() {
        await this.page.keyboard.press("Enter");
    }

    async shiftTab() {
        await this.page.keyboard.press("Shift+Tab");
    }

    async pressAlt() {
        await this.page.keyboard.press("Alt");
    }

    async pressControl() {
        await this.page.keyboard.press("Control");
    }

    async tab() {
        await this.page.keyboard.press("Tab");
    }

    async escape() {
        await this.page.keyboard.press("Escape");
    }

    async backspace() {
        await this.page.keyboard.press("Backspace");
    }

    async delete() {
        await this.page.keyboard.press("Delete");
    }

    async dropDownUsingValue(locator, value) {
        await this.page.locator(locator).selectOption({ value });
    }

    async dropDownUsingLabel(locator, label) {
        await this.page.locator(locator).selectOption({ label });
    }

    async dropDownUsingIndex(locator, index) {
        await this.page.locator(locator).selectOption({ index });
    }

    async allText(locator) {
        return await this.page.locator(locator).allInnerTexts();
    }

    async expectVisible(locator) {
        await expect(this.page.locator(locator)).toBeVisible({ timeout: 30000 });
    }

    async expectHidden(locator) {
        await expect(this.page.locator(locator)).toBeHidden();
    }

    async expectText(locator, expectedText) {
        await expect(this.page.locator(locator)).toHaveText(expectedText);
    }

    async expectUrl(expectedUrl) {
        await expect(this.page).toHaveURL(expectedUrl);
    }

    async expectTitle(expectedTitle) {
        await expect(this.page).toHaveTitle(expectedTitle);
    }
}

module.exports = BaseClass;