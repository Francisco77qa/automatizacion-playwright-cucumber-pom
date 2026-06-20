import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

When('el usuario agrega el producto {string} al carrito', async function (this: CustomWorld, productName: string) {
  this.productsPage = this.productsPage ?? new ProductsPage(this.page);
  await this.productsPage.addProductToCart(productName);
});

Then('el contador del carrito debería mostrar {int} producto', async function (this: CustomWorld, expected: number) {
  const count = await this.productsPage.getCartCount();
  expect(count).toBe(expected);
});

Then('el contador del carrito debería mostrar {int} productos', async function (this: CustomWorld, expected: number) {
  const count = await this.productsPage.getCartCount();
  expect(count).toBe(expected);
});

When('el usuario navega al carrito de compras', async function (this: CustomWorld) {
  this.productsPage = this.productsPage ?? new ProductsPage(this.page);
  await this.productsPage.goToCart();
  this.cartPage = new CartPage(this.page);
});

Then('debería ver el producto {string} en el carrito', async function (this: CustomWorld, productName: string) {
  expect(await this.cartPage.isProductInCart(productName)).toBeTruthy();
});

When('el usuario procede al checkout', async function (this: CustomWorld) {
  await this.cartPage.proceedToCheckout();
  this.checkoutPage = new CheckoutPage(this.page);
});

When(
  'el usuario completa la información de envío con nombre {string}, apellido {string} y código postal {string}',
  async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
    await this.checkoutPage.fillShippingInfo(firstName, lastName, postalCode);
  }
);

When('el usuario confirma el pedido', async function (this: CustomWorld) {
  await this.checkoutPage.finishOrder();
});

Then('debería ver el mensaje de confirmación de compra', async function (this: CustomWorld) {
  const message = await this.checkoutPage.getConfirmationMessage();
  expect(message).toContain('Thank you for your order');
});
