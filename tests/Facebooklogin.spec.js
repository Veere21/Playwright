const { test, expect } = require('@playwright/test');

test('Facebook login test', async ({ page }) => {
  await page.goto('https://www.facebook.com/');

  await page.getByLabel('Email address or mobile number')
            .fill('7997896777',{delay:500});

  await page.getByLabel('Password')
            .fill('######',{delay : 300});

  await page.getByLabel('Log in').click()

  //await expect(page).toHaveURL(/facebook\.com/);
  await page.waitForTimeout(5000)
 // await page.toHaveURL(facebook)
});