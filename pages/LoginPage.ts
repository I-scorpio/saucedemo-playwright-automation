import { Page } from '@playwright/test';
import { loginLocators } from '../locators/login';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.fill(loginLocators.username, username);
    await this.page.fill(loginLocators.password, password);
    await this.page.click(loginLocators.loginButton);
  }

  getError() {
    return this.page.locator(loginLocators.error);
  }
}