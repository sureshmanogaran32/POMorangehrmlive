import { test, expect } from "@playwright/test";
import { LoginPage } from "../page/LoginPage";
import { Dashboard } from "../page/Dashboard";

test.describe("Verify Dashboard & Click Admin Page", () => {
  let dashboard;
  let loginPage;

  test.beforeEach("URL Launch", async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.gotoURL();
    await loginPage.verifyTitle();
    await loginPage.performLogin("Admin", "admin123");
  });
  test("Verify Dashboard", async ({ page }) => {
    dashboard = new Dashboard(page);
    await dashboard.waitForDashboard();
    await dashboard.verifyDashboard();
  });
  test("Click Admin Page in Dashboard", async ({ page }) => {
    dashboard = new Dashboard(page);
    await dashboard.waitForDashboard();
    await dashboard.clickAdmin();
  });
});
