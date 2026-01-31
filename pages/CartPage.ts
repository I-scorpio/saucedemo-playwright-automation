import { Page } from '@playwright/test';
import { cartLocators } from '../locators/cart';

export class CartPage {
  constructor(private page: Page) {}

  async hasItem(name: string) {
    return this.page.locator(cartLocators.cartItem).filter({ hasText: name });
  }

  async checkout() {
    await this.page.click(cartLocators.checkoutButton);
  }
}