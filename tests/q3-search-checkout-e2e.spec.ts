import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderDetailsPage } from '../pages/OrderDetailsPage';
import { uniqueUser } from '../utils/testData';
import { snap } from '../utils/screenshot';

const SEARCH_TERM = 'Computing';
const PRODUCT = 'Computing and Internet';
const QTY = 3;

test('Q3 - Search product, increase qty, checkout and view order details (E2E)', async ({ page }) => {
  const user = uniqueUser();
  const register = new RegisterPage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const orderDetails = new OrderDetailsPage(page);

  // Precondition: independent test -> create its own user (auto logged-in after registration)
  await register.open();
  await register.register(user);
  await expect(register.result).toContainText('Your registration completed');
  await register.continueButton.click();

  // Search
  await register.search(SEARCH_TERM);
  await expect(results.resultTitles.filter({ hasText: PRODUCT }).first()).toBeVisible();
  await snap(page, '01-search-results');

  // Open product, increase quantity, add to cart
  await results.openProduct(PRODUCT);
  await expect(product.title).toHaveText(PRODUCT);
  await product.setQuantity(QTY);
  await product.addToCartAndWait();
  await snap(page, '02-added-to-cart');

  // Cart: agree to terms, checkout
  await cart.open();
  await expect(cart.quantityOf(PRODUCT)).toHaveValue(String(QTY));
  await cart.terms.check();
  await expect(cart.terms).toBeChecked();
  await snap(page, '03-cart-terms-agreed');
  await cart.checkoutButton.click();

  // Checkout steps
  await checkout.placeOrder();
  await expect(checkout.completedTitle).toContainText('Your order has been successfully processed!');
  await expect(checkout.orderNumber).toContainText('Order number');
  await snap(page, '04-order-confirmed');

  // Order details
  await checkout.orderDetailsLink.click();
  await expect(orderDetails.container).toBeVisible();
  await expect(orderDetails.orderNumber).toBeVisible();
  await expect(orderDetails.container).toContainText(PRODUCT);
  await snap(page, '05-order-details');
});
