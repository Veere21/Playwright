import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://wpvip.adportsgroup.com/ourclusters/');
  const color=await page.locator('#content-cluster-0').getByRole('link', { name: 'EXPLORE' }).hover();
  console.log(color)
  await page.getByRole('link', {name : 'Maritime & Shipping'}).click()
  await page.waitForTimeout(5000)
  await page.getByPlaceholder('Full Name').type('Veerendra',{delay : 1000})
  await page.getByPlaceholder('email@domain.ae').fill('test@gmail.com',{delay :1000})
  await page.getByPlaceholder('eg. Operations').fill('testing',{delay : 500})
});