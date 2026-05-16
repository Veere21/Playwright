import { test, expect } from '@playwright/test';

test('fill first name field', async ({ page }) => {
    await page.goto('https://wpvip.adportsgroup.com/kismayoseaport/');

    const nameInput = page.locator('input[name="first-name"]');

    // Fill the field
    await nameInput.fill('<br>test<br>');

    // Verify the value
    await expect(nameInput).toHaveValue('<br>test<br>');
    await page.getByText('SUBMIT').click()
});