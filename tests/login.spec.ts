import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";

// ── Test data ─────────────────────────────────────────────────────────
const VALID_USER = {
  username: "standard_user",
  password: "secret_sauce",
};

// ── Test suite ────────────────────────────────────────────────────────────────
test.describe("Login Flow — SauceDemo", () => {

  // Declare page objects at describe-scope so every test can access them
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  // beforeEach runs before every test — sets up fresh page objects
  test.beforeEach(async ({ page }) => {
    loginPage   = new LoginPage(page);
    productsPage = new ProductsPage(page);
  });

  // ── Exercise 1: Happy-path login ─────────────────────────────────────────
  test("should log in successfully and display the products page", async ({ page }) => {

    // STEP 1 — Navigate to https://www.saucedemo.com/
    await loginPage.goto();

    // STEP 2 — Enter credentials
    // STEP 3 — Click Login  (loginAs wraps both steps cleanly)
    await loginPage.loginAs(VALID_USER.username, VALID_USER.password);

    // STEP 4 — Verify the user landed on the Products page
    // 4a. URL should contain /inventory.html
    await expect(page).toHaveURL(/.*inventory\.html/);

    // 4b. The page title element should read "Products"
    await expect(productsPage.pageTitle).toHaveText("Products");

    // 4c. The inventory list should be visible (products are rendered)
    await expect(productsPage.productList).toBeVisible();

    // 4d. The shopping-cart icon confirms the authenticated header is present
    await expect(productsPage.shoppingCartLink).toBeVisible();

    // STEP 5 — Take a screenshot after successful login
    // Screenshots land in the project root; tweak the path as needed
    await productsPage.takeScreenshot("screenshots/successful-login.png");
  });

  // ── Negative test — wrong password ─────────────────────────────────
  test("should show an error message for invalid credentials", async () => {

    await loginPage.goto();
    await loginPage.login("standard_user", "wrong_password");

    // The error container should appear with an appropriate message
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match"
    );
  });
});
