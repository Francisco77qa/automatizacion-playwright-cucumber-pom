import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private readonly pageTitle = '.title';
  private readonly inventoryList = '.inventory_list';
  private readonly cartBadge = '.shopping_cart_badge';

  constructor(page: Page) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    return this.isVisible(this.inventoryList);
  }

  async getPageTitleText(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.page
      .locator('.inventory_item', { hasText: productName })
      .locator('[data-test^="add-to-cart"]')
      .click();
  }

  async getCartCount(): Promise<number> {
    const badge = this.page.locator(this.cartBadge);
    if (!(await badge.isVisible())) return 0;
    return parseInt(await badge.textContent() ?? '0', 10);
  }

  async goToCart(): Promise<void> {
    await this.click('.shopping_cart_link');
  }
}
