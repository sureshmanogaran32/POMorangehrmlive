import { Page, Locator, expect } from "@playwright/test";

export class Dashboard {
  private readonly page;
  private readonly dashboardTitle;
  private readonly adminMenuItem;

  constructor(page: Page) {
    this.page = page;
    this.dashboardTitle = page.locator("h6:has-text('Dashboard')");
    this.adminMenuItem = page.getByText("Admin").first();
  }

  async verifyDashboard() {
    await expect(this.dashboardTitle).toBeVisible();
    await expect(this.dashboardTitle).toHaveText("Dashboard");
  }
  async waitForDashboard() {
    await this.page.waitForLoadState("load");
    //this.page.waitForTimeout(10000);
  }

  async clickAdmin() {
    await this.adminMenuItem.click();
  }
}
