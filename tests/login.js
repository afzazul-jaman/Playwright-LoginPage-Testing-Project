 
class LoginPage {
    constructor(page) {
        this.page = page;
        this.url = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
        this.usernameInput = "//input[@placeholder='Username']";
        this.passwordInput = "//input[@placeholder='Password']";
        this.loginButton = "//button[@type='submit']";
    }

    async navigate() {
        await this.page.goto(this.url);
    }

    async loginThisPage(username = "Admin", password = "admin123") {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }
}

module.exports = LoginPage;
