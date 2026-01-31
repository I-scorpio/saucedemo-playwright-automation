import { Page } from '@playwright/test';
import { checkoutLocators } from '../locators/checkout';

export class CheckoutPage {
  constructor(private page: Page) {}

  async fillForm(first: string, last: string, zip: string) {
    await this.page.fill(checkoutLocators.firstName, first);
    await this.page.fill(checkoutLocators.lastName, last);
    await this.page.fill(checkoutLocators.postalCode, zip);
    await this.page.click(checkoutLocators.continue);
  }

  async finish() {
    await this.page.click(checkoutLocators.finish);
    return this.page.locator(checkoutLocators.completeHeader);
  }
}