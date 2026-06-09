const {expect}=require('@playwright/test');
class LoginPage {

    
    constructor(page) {
        this.page = page;

        this.loginButton = this.page.locator('#login2');
        this.username = this.page.locator('#loginusername');
        this.password = this.page.locator('#loginpassword');
        this.Login = this.page.getByRole('button', { name: 'Log in' });
        this.welcomeTitle = this.page.locator('#nameofuser');

    }

    async navigateToURL(){
        await this.page.goto('https://www.demoblaze.com/index.html');
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async enterUsername(username) {
        await this.username.fill(username);
    }


    async enterPassword(password) {
        await this.password.fill(password);
    }

    async clickLoginButton() {
        await this.Login.click();
    }

  async getTitleValue() {

    await expect(this.welcomeTitle).toBeVisible();

    return await this.welcomeTitle.textContent();
}

}
module.exports = { LoginPage };