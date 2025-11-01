
const { test, expect } = require("@playwright/test");
const LoginPage = require("./login");

test('Testing Login Page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.loginThisPage();
});
