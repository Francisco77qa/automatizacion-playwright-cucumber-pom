import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * Page Object de la pantalla de login.
 * Encapsula los locators (selectores) y expone acciones de negocio
 * (login, fillUsername, etc.) en lugar de exponer los selectores hacia afuera.
 */
export class LoginPage extends BasePage {
  // Locators privados: si la UI cambia, solo se toca este archivo.
  private readonly usernameInput = '#user-name';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';
  private readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async fillUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  async submit(): Promise<void> {
    await this.click(this.loginButton);
  }

  /** Acción de negocio compuesta: login completo en un solo método. */
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.submit();
  }

  async getErrorMessage(): Promise<string> {
    return this.getText(this.errorMessage);
  }
}
