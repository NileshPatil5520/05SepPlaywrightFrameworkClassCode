// pages/LoginPage.js  — VERSION 1 (basic)
export class LoginPage {
  constructor(page) {
    this.page = page;
    // Locators live HERE, not in the test
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

  async open(path = '/') {
    await this.page.goto(path);

  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

export default LoginPage;  // jab Class nehi hota tab use kar saktey ho dono mai se ek hi use karo 
