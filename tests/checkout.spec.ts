import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { checkoutLocators } from '../locators/checkout';
import { credentials, testUser, testData } from '../utils/config';

test('complete checkout flow', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login(credentials.username, credentials.password);

  const products = new ProductsPage(page);
  await products.addItemToCart(testData.productName);
  await products.goToCart();

  const cart = new CartPage(page);
  await cart.checkout();

  const checkout = new CheckoutPage(page);
  await checkout.fillForm(testUser.firstName, testUser.lastName, testUser.postalCode);
  await expect(await checkout.finish()).toContainText(checkoutLocators.successMessage);
});