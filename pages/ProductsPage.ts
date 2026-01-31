import { Page } from '@playwright/test';
import { productsLocators } from '../locators/products';

export class ProductsPage {
  constructor(private page: Page) {}

  async addItemToCart(productName: string) {
    const productLocator = this.page.locator(`.inventory_item:has-text("${productName}") button`);
    await productLocator.click();
  }

  async goToCart() {
    await this.page.click(productsLocators.cartLink);
  }
}