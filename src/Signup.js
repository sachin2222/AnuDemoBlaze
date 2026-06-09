const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('user clicks on signup button on Home Page', async function () {

    await this.page.locator('#signin2').click();



});


When('user enters username {string} and passsword {string} on signup window', async function (username, password) {

    await this.page.locator('#sign-username').fill(username);
    await this.page.locator('#sign-password').fill(password);

});


Then('user clicks on signup Button and user should see message {string}', async function (message) {

        this.page.on('dialog', async dialog => {
            await expect(dialog.message()).toContain(message);
            await dialog.accept();
        });
    
        await this.page.getByRole('button', { name: 'Sign up' }).click();

});