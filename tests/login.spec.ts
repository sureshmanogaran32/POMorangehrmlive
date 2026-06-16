import { test, expect } from "@playwright/test";
import { LoginPage } from "../page/LoginPage";

test.describe("Execute Login Module Test Cases", () => {
  let loginPage;
  test.beforeEach("URL Launch", async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.gotoURL();
    await loginPage.verifyTitle();
  });

  test("TC_LOGIN_01 | Positive Test Case", async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.performLogin("Admin", "admin123");
    const displayName = page.locator(".oxd-userdropdown-name");

    await expect(displayName).toBeVisible();    
  });
});
