import { Page, Locator } from "@playwright/test";

/**
 * ProductsPage — Page Object Model for the SauceDemo inventory/products screen.
 *
 * After a successful login the user lands here.  This POM exposes the key
 * landmarks we need to assert on.
 */
export class ProductsPage {
  // ── Locators ──────────────────────────────────────────────────────────────
  readonly pageTitle: Locator;
  readonly productList: Locator;
  readonly shoppingCartLink: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle       = page.locator(".title");                   // "Products" heading
    this.productList     = page.locator(".inventory_list");          // grid of products
    this.shoppingCartLink = page.locator(".shopping_cart_link");     // cart icon in header
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  /** Returns the current page URL — useful for URL-based assertions. */
  url(): string {
    return this.page.url();
  }

  /**
   * Takes a screenshot and saves it to the given path.
   * Playwright automatically creates any missing parent directories.
   */
  async takeScreenshot(path: string): Promise<void> {
    await this.page.screenshot({ path, fullPage: true });
  }
}

