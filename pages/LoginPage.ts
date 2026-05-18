import { Page, Locator } from "@playwright/test";

/**
 * LoginPage — Page Object Model (POM) for the SauceDemo login screen.
 *
 * Why POM? Centralises all selectors and actions for the login page so that:
 *  - Tests stay readable (no raw selectors scattered around)
 *  - A single change here fixes every test if the UI changes
 */
export class LoginPage {
  // ── Locators ──────────────────────────────────────────────────────────────
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    // Prefer role/label selectors — they are resilient and accessibility-friendly
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton   = page.locator('[data-test="login-button"]');
    this.errorMessage  = page.locator('[data-test="error"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Navigate to the login page (uses baseURL from playwright.config.ts). */
  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  /** Fill in credentials and click Login. */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Convenience: perform a full login flow including navigation. */
  async loginAs(username: string, password: string): Promise<void> {
    await this.goto();
    await this.login(username, password);
  }
}
