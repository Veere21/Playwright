//import { test, expect } from '@playwright/test';

// test('Google search with autocomplete', async ({ page }) => {
//     // Hide automation signals
//     await page.addInitScript(() => {
//         Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
//     });
//     await page.goto("https://www.google.com/");
    
//     // Human-like typing with delay
//     await page.locator("textarea[name='q']").pressSequentially("F1 racing", { delay: 800 });
//     await page.waitForSelector("ul[role='listbox'] li");
//     await page.keyboard.press("ArrowDown");
//     await page.waitForTimeout(500);
//     await page.keyboard.press("ArrowDown");
//     await page.waitForTimeout(500);
//     await page.keyboard.press("Enter");
//     await page.waitForTimeout(3000)
//     await page.waitForLoadState("networkidle");
// });

import { test } from '@playwright/test';
import { chromium } from '@playwright/test';

test('Google search with autocomplete', async () => {
    const browser = await chromium.launch({
        headless: false,
        executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', // Windows
        // executablePath: '/usr/bin/google-chrome', // Linux
        // executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', // Mac
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.google.com/");
    await page.locator("textarea[name='q']").pressSequentially("F1 racing", { delay: 120 });
    await page.waitForSelector("ul[role='listbox'] li");
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(500);
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(500);
    await page.keyboard.press("Enter");
    await page.waitForLoadState("networkidle");

    await browser.close();
});