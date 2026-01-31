import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { credentials, testData } from '../utils/config';

test('add item to cart and verify', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login(credentials.username, credentials.password);

  const products = new ProductsPage(page);
  await products.addItemToCart(testData.productName);
  await products.goToCart();

  const cart = new CartPage(page);
  await expect(await cart.hasItem(testData.productName)).toBeVisible();
});