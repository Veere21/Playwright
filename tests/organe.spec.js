import { test, expect } from '@playwright/test';

test("login verification - invalid credentials", async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("Password");

  await page.locator("button[type='submit']").click();

  // Wait for the error message (recommended)
  const errorLocator = page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']");
//   await errorLocator.waitFor({ timeout: 5000 });
    page.waitForTimeout("5000")
  const errormsg = await errorLocator.textContent();
  console.log("msg is " + errormsg);

  expect(errormsg.includes("Invalid")).toBeTruthy();
  expect(errormsg==="Invalid credentials").toBeTruthy();
});