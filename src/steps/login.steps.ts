import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

Given('que el usuario está en la página de login', async function (this: CustomWorld) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
});

When(
  'el usuario ingresa el usuario {string} y la contraseña {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.fillUsername(username);
    await this.loginPage.fillPassword(password);
  }
);

When('hace clic en el botón de iniciar sesión', async function (this: CustomWorld) {
  await this.loginPage.submit();
});

Then('debería ver la página de productos', async function (this: CustomWorld) {
  this.productsPage = new ProductsPage(this.page);
  expect(await this.productsPage.isLoaded()).toBeTruthy();
});

Then('el título de la página debería ser {string}', async function (this: CustomWorld, expectedTitle: string) {
  const actualTitle = await this.productsPage.getPageTitleText();
  expect(actualTitle).toBe(expectedTitle);
});

Then(
  'debería ver un mensaje de error que contiene {string}',
  async function (this: CustomWorld, partial: string) {
    const actualMessage = await this.loginPage.getErrorMessage();
    expect(actualMessage).toContain(partial);
  }
);
