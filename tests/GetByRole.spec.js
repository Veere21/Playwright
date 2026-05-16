import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────────────────────
// BASE URL CONFIG
// ─────────────────────────────────────────────────────────────
const BASE_URL = 'https://www.saucedemo.com';

//─────────────────────────────────────────────────────────────
//1. LOGIN PAGE TESTS
//─────────────────────────────────────────────────────────────
test.describe('Login Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('Verify login page heading', async ({ page }) => {
    // heading role + name
    await expect(page.getByText('Swag Labs')).toBeVisible()
  });

  test('Login with valid credentials', async ({ page }) => {
    // textbox role + name (matched via placeholder/label)
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');

    // button role + name (exact match)
    await page.getByRole('button', { name: 'Login' }).click();

    // After login → verify inventory page heading
    await expect(page.getByText('Swag Labs')).toBeVisible();
  });

  test('Login button is enabled by default', async ({ page }) => {
    // button + disabled: false
    await expect(page.getByRole('button', { name: 'Login', disabled: false })).toBeEnabled();
  });

  test('Show error message on invalid login', async ({ page }) => {
    await page.getByRole('textbox', { name: /username/i }).fill('wrong_user');
    await page.getByRole('textbox', { name: /password/i }).fill('wrong_pass');
    await page.getByRole('button', { name: 'Login' }).click();

    // alert role → error message
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('Username and password do not match');
  });

  test('Textbox fields are not disabled', async ({ page }) => {
    // textbox + disabled: false
    await expect(page.getByRole('textbox', { name: /username/i, disabled: false })).toBeEnabled();
    await expect(page.getByRole('textbox', { name: /password/i, disabled: false })).toBeEnabled();
  });

  test('Verify login with locked_out_user', async ({ page }) => {
    await page.getByRole('textbox', { name: /username/i }).fill('locked_out_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toContainText('Sorry, this user has been locked out');
  });

});


// ─────────────────────────────────────────────────────────────
// 2. INVENTORY PAGE TESTS
// ─────────────────────────────────────────────────────────────
test.describe('Inventory Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');
  });

  test('Verify inventory page heading', async ({ page }) => {
    // heading + level: 2 (Products heading is h2 inside header)
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('Verify all product images load', async ({ page }) => {
    // img role — checks alt text of product images
    await expect(page.getByRole('img', { name: 'Sauce Labs Backpack' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Sauce Labs Bike Light' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Sauce Labs Bolt T-Shirt' })).toBeVisible();
  });

  test('Add product to cart using button', async ({ page }) => {
    // button + exact name
    await page.getByRole('button', { name: 'Add to cart', exact: false }).first().click();

    // After adding, button text changes to "Remove"
    await expect(page.getByRole('button', { name: 'Remove', exact: false }).first()).toBeVisible();
  });

  test('Add specific product — Sauce Labs Backpack', async ({ page }) => {
    // button + exact name match
    await page.getByRole('button', { name: 'Add to cart', exact: false }).first().click();
    await expect(page.getByText('Remove')).toBeVisible();
  });

  test('Remove product from inventory page', async ({ page }) => {
    // Add first
    await page.getByRole('button', { name: 'Add to cart', exact: false }).first().click();

    // Remove button should appear
    const removeBtn = page.getByRole('button', { name: 'Remove', exact: false }).first();
    await expect(removeBtn).toBeVisible();
    await removeBtn.click();

    // Add to cart button should reappear
    await expect(page.getByRole('button', { name: 'Add to cart', exact: false }).first()).toBeVisible();
  });

  test('Navigate to product detail via link', async ({ page }) => {
    // link role — product name links
    await page.getByRole('img', { name : 'Sauce Labs Backpack' }).click();

    // Verify we're on product detail page
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByRole('button', { name: /Add to cart/i })).toBeVisible();
  });

  test('Navigate to cart via link', async ({ page }) => {
    // link role — cart icon is an anchor tag
    await page.locator('[data-test="shopping-cart-link"]').click()
    await expect(page.getByText('Your Cart')).toBeVisible()
    await expect(page.getByRole('button',{name : 'Checkout'})).toBeVisible();
  });

  test('Verify sort dropdown (combobox)', async ({ page }) => {
    // combobox role — product sort dropdown
    const sortDropdown = page.getByRole('combobox');
    console.log(sortDropdown)
    await expect(sortDropdown).toBeVisible();

    // Select "Price (low to high)"
    await sortDropdown.selectOption('lohi');
    await expect(sortDropdown).toHaveValue('lohi');

    // Select "Name (Z to A)"
    await sortDropdown.selectOption('za');
    await expect(sortDropdown).toHaveValue('za');
  });

  test('Open hamburger menu (button + expanded)', async ({ page }) => {
    // button that controls menu panel (expanded state)
    const menuBtn = page.getByRole('button', { name: 'Open Menu' });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    // Menu should expand — verify links inside navigation
    await expect(page.getByRole('link', { name: 'All Items' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Reset App State' })).toBeVisible();
  });

  test('Logout via navigation menu', async ({ page }) => {
    // Open menu → click logout link
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();

    // Should redirect back to login page
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  test('Verify multiple product images exist', async ({ page }) => {
    // img role — count check (6 products total)
    const images = page.getByRole('img', { name: /Sauce Labs/i });
    await expect(images).toHaveCount(5);//6 th text was changed
  });

});


// ─────────────────────────────────────────────────────────────
// 3. CART PAGE TESTS
// ─────────────────────────────────────────────────────────────
test.describe('Cart Page', () => {

  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto(BASE_URL);
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');

    // Add two products to cart
    const addButtons = page.getByRole('button', { name: /add to cart/i });
    await addButtons.nth(0).click();
    await addButtons.nth(1).click();

    // Navigate to cart
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.waitForURL('**/cart.html');
  });

  test('Verify cart page heading', async ({ page }) => {
    await expect(page.getByText('Your Cart')).toBeVisible();
  });
  
  test('Debug cart locators', async ({ page }) => {
  // Print count for different locators
  console.log('listitem count:', await page.getByRole('listitem').count());
  console.log('inventory-item count:', await page.getByTestId('inventory-item').count());
  console.log('.cart_item count:', await page.locator('.cart_item').count());
  console.log('.cart_item_label count:', await page.locator('.cart_item_label').count());

  // Print full cart HTML
  const cartHtml = await page.locator('.cart_list').innerHTML();
  console.log('Cart HTML:', cartHtml);
});

test('Verify cart contains 2 items', async ({ page }) => {
  await expect(page.locator('.cart_item')).toHaveCount(2); // ✅
});

  test('Remove one item from cart', async ({ page }) => {
    // button role — Remove button inside cart
    const removeButtons = page.getByRole('button', { name: /remove/i });
    await expect(removeButtons).toHaveCount(2);
    await removeButtons.first().click();

    // After removal — only 1 item should remain
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  test('Continue shopping button navigates back', async ({ page }) => {
    // button role + name
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.waitForURL('**/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('Checkout button is enabled', async ({ page }) => {
    // button + disabled: false
    const checkoutBtn = page.getByRole('button', { name: 'Checkout', disabled: false });
    await expect(checkoutBtn).toBeEnabled();
    await checkoutBtn.click();
    await page.waitForURL('**/checkout-step-one.html');
  });

  test('Verify cart items are displayed as list', async ({ page }) => {
    // list role
    await expect(page.getByRole('list')).toBeVisible();
  });

});


// ─────────────────────────────────────────────────────────────
// 4. CHECKOUT PAGE TESTS
// ─────────────────────────────────────────────────────────────
test.describe('Checkout - Step 1 (Personal Info)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');

    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button',{name : 'checkout'}).click();
    await page.waitForURL('**/checkout-step-one.html');
  });
  

  test('Verify checkout step 1 heading', async ({ page }) => {
    // heading role
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();
  });

  test('Fill checkout form using textbox roles', async ({ page }) => {
    // textbox role + name (via placeholder)
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').fill('Doe');
    await page.getByPlaceholder('Zip/Postal Code').fill('500001');

    // Verify filled values
    await expect(page.getByRole('textbox', { name: /first name/i })).toHaveValue('John');
    await expect(page.getByRole('textbox', { name: /last name/i })).toHaveValue('Doe');
    await expect(page.getByRole('textbox', { name: /zip/i })).toHaveValue('500001');
  });

  test('Continue button proceeds to step 2', async ({ page }) => {
    await page.getByRole('textbox', { name: /first name/i }).fill('John');
    await page.getByRole('textbox', { name: /last name/i }).fill('Doe');
    await page.getByPlaceholder('Zip/Postal Code').fill('500001');

    // button role + name
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForURL('**/checkout-step-two.html');
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
  });

  test('Cancel button navigates back to cart', async ({ page }) => {
    // button role
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.waitForURL('**/cart.html');
  });

  test('Show error when fields are empty', async ({ page }) => {
    // Submit without filling → error
    await page.getByRole('button', { name: 'Continue' }).click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('First Name is required');
  });

});


// ─────────────────────────────────────────────────────────────
// 5. CHECKOUT OVERVIEW PAGE TESTS
// ─────────────────────────────────────────────────────────────
test.describe('Checkout - Step 2 (Overview)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');

    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByRole('textbox', { name: /first name/i }).fill('John');
    await page.getByRole('textbox', { name: /last name/i }).fill('Doe');
    await page.getByRole('textbox', { name: /zip/i }).fill('500001');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForURL('**/checkout-step-two.html');
  });

  test('Verify overview heading', async ({ page }) => {
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
  });

  test('Finish button completes order', async ({ page }) => {
    // button + name
    await page.getByRole('button', { name: 'Finish' }).click();
    await page.waitForURL('**/checkout-complete.html');
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });

  test('Cancel button returns to inventory', async ({ page }) => {
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.waitForURL('**/inventory.html');
  });

  test('Cart items are listed in overview', async ({ page }) => {
    // listitem role — products in order summary
    const items = page.getByRole('listitem');
    await expect(items.first()).toBeVisible();
  });

});


// ─────────────────────────────────────────────────────────────
// 6. CHECKOUT COMPLETE PAGE TESTS
// ─────────────────────────────────────────────────────────────
test.describe('Checkout Complete Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');

    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByRole('textbox', { name: /first name/i }).fill('John');
    await page.getByRole('textbox', { name: /last name/i }).fill('Doe');
    await page.getByRole('textbox', { name: /zip/i }).fill('500001');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Finish' }).click();
    await page.waitForURL('**/checkout-complete.html');
  });

  test('Verify order success heading', async ({ page }) => {
    // heading role
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });

  test('Verify success image is visible', async ({ page }) => {
    // img role + name (alt text)
    await expect(page.getByRole('img', { name: 'Pony Express' })).toBeVisible();
  });

  test('Back Home button returns to inventory', async ({ page }) => {
    // button role + exact name
    await page.getByRole('button', { name: 'Back Home' }).click();
    await page.waitForURL('**/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
  });

});


// ─────────────────────────────────────────────────────────────
// 7. FULL END-TO-END FLOW TEST
// ─────────────────────────────────────────────────────────────
test.describe('Full E2E - Login to Order Complete', () => {

  test('Complete purchase of 2 products', async ({ page }) => {
    await page.goto(BASE_URL);

    // ── Login ──
    await page.getByRole('textbox', { name: /username/i }).fill('standard_user');
    await page.getByRole('textbox', { name: /password/i }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Products' )).toBeVisible();

    // ── Sort products ──
    await page.getByRole('combobox').selectOption('lohi'); // Price low to high

    // ── Add 2 products ──
    const addBtns = page.getByRole('button', { name: /add to cart/i });
    await addBtns.nth(0).click();
    await addBtns.nth(1).click();

    // ── Go to Cart ──
    await page.locator('.shopping_cart_link').click();
    await expect(page.getByText('Your Cart')).toBeVisible();
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // ── Checkout ──
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByRole('textbox', { name: /first name/i }).fill('Jane');
    await page.getByRole('textbox', { name: /last name/i }).fill('Smith');
    await page.getByRole('textbox', { name: /zip/i }).fill('400001');
    await page.getByRole('button', { name: 'Continue' }).click();

    // ── Overview ──
    await expect(page.getByText('Checkout: Overview' )).toBeVisible();
    await page.getByRole('button', { name: 'Finish' }).click();

    // ── Confirmation ──
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Pony Express' })).toBeVisible();

    // ── Back Home ──
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page.getByText('Products')).toBeVisible();
  });

});