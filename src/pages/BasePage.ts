import { Page } from 'playwright';

/**
 * BasePage centraliza las acciones genéricas de Playwright (click, fill, etc.)
 * para que las Page Objects concretas solo definan SUS locators y SU lógica.
 * Cualquier nueva página debe extender esta clase.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string = ''): Promise<void> {
    const baseUrl = process.env.BASE_URL || 'https://www.saucedemo.com';
    await this.page.goto(`${baseUrl}${path}`);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  protected async click(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  protected async fill(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  protected async getText(selector: string): Promise<string> {
    return (await this.page.locator(selector).textContent())?.trim() ?? '';
  }

  protected async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible();
  }

  protected async waitForSelector(selector: string): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible' });
  }
}
