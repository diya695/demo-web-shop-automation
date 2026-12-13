import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { CategoryPage } from '../pages/CategoryPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { uniqueUser } from '../utils/testData';
import { snap } from '../utils/screenshot';

const CATEGORY = 'Books';
const PRODUCT = 'Computing and Internet';
const QTY = 2;

test('Q2 - Register, login, add product to cart and verify cart', async ({ page }) => {
  const user = uniqueUser();
  const register = new RegisterPage(page);
  const login = new LoginPage(page);
  const category = new CategoryPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  // Register
  await register.open();
  await register.register(user);
  await expect(register.result).toContainText('Your registration completed');
  await snap(page, '01-registration-completed');
  await register.continueButton.click();

  // Log out then log in explicitly (registration auto-logs in)
  await register.logout();
  await login.open();
  await login.login(user.email, user.password);
  await expect(login.accountLink).toHaveText(user.email);
  await snap(page, '02-logged-in');

  // Category -> product -> add to cart
  await login.openCategory(CATEGORY);
  await category.openProduct(PRODUCT);
  await expect(product.title).toHaveText(PRODUCT);
  await product.setQuantity(QTY);
  await product.addToCartAndWait();
  await snap(page, '03-added-to-cart');

  // Verify cart
  await cart.open();
  await expect(cart.row(PRODUCT)).toBeVisible();
  await expect(cart.quantityOf(PRODUCT)).toHaveValue(String(QTY));
  await snap(page, '04-cart-verified');
});
