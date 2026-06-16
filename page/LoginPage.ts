import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
  private page: Page;
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private errorMessage: Locator;
  private loginTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.locator("button[type='submit']");
    this.errorMessage = page.locator("div[role='alert'] p");
    this.loginTitle = page.locator("h5:has-text('Login')");
  }

  async gotoURL() {
    await this.page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
  }
  async verifyTitle() {
    await expect(this.loginTitle).toBeVisible();
    await expect(this.loginTitle).toContainText("Login");
  }

  async performLogin(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
