const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

Given('user is on demo Blaze Application', async function () {

    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigateToURL();
    await expect(this.page).toHaveTitle('STORE');

});

When('user enters username {string} and passsword {string}', async function (username, password) {

    await this.loginPage.clickLogin();
    await this.loginPage.enterUsername(username);
    await this.loginPage.enterPassword(password);


});

Then('user clicks on login Button', async function () {

    await this.loginPage.clickLoginButton();
});



Then('user should see its Name {string} with welcome title', async function (username) {
    const title = await this.loginPage.getTitleValue();

    expect(title).toContain(username);
});

Then('user clicks on login Button and user should see warning alert popup with message {string}', async function (warningmessage) {

    this.page.on('dialog', async (dialog) => {

        expect(dialog.message()).toBe(warningmessage);

        await dialog.accept();

    });

    await this.page.getByRole('button', { name: 'Log in' }).click();

});