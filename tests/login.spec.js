const {test,expect}=require("@playwright/test")
test("valid login", async function({page}) {
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.screenshot({ path: 'screenshot.png', fullPage: true });
    await page.locator("//input[@id='username']").fill("student");
    await page.locator("//input[@id='password']").fill("Password123");
    await page.locator("//button[@id='submit']").click();
    await page.waitForTimeout(3000)
    await expect(page).toHaveURL(/logged-in-successfully/)
    await page.getByText("Log out").click()
    await page.waitForTimeout(3000)
    await expect(page).toHaveURL(/practice-test-login/)
})