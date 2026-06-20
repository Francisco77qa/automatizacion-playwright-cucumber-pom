import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly cartList = '.cart_list';
  private readonly itemName = '.inventory_item_name';
  private readonly checkoutButton = '[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    return this.isVisible(this.cartList);
  }

  async isProductInCart(productName: string): Promise<boolean> {
    const names = await this.page.locator(this.itemName).allTextContents();
    return names.some((name) => name.trim() === productName);
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.checkoutButton);
  }
}
