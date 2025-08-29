const { test, expect } = require('@playwright/test');

test.describe('TextBox Example Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Configure browser version (Playwright handles versions differently)
    // Playwright automatically manages browser versions
    await page.goto('https://www.leafground.com/input.xhtml');
    await page.waitForTimeout(3000); // Equivalent to Thread.sleep(3000)
  });

  test('text box tests', async ({ page }) => {
    // 01) Type your name
    await page.locator('#j_idt88\\:name').fill('sachith maduwantha');

    // 02) Append Country to this City.
    const appendText = page.locator('#j_idt88\\:j_idt91');
    await appendText.fill('Sri Lanka');

    // 03) Verify if text box is disabled
    const disabledInput = page.locator('input[name="j_idt88:j_idt93"]');
    const isEnabled = await disabledInput.isEnabled();
    console.log('Is Text Box enabled: ' + isEnabled);

    // 04) Clear the typed text.
    await page.locator('//*[@id="j_idt88:j_idt95"]').clear();

    // 05) Retrieve the typed text.
    const textElement = page.locator('#j_idt88\\:j_idt97');
    const value = await textElement.inputValue();
    console.log(value);

    // 06) Type email and Tab. Confirm control moved to next element.
    const emailInput = page.locator('#j_idt88\\:j_idt99');
    await emailInput.fill('sachith@gmail.com');
    await emailInput.press('Tab');
    
    // Verify focus moved to next element by checking if another element is focused
    // You might need to adjust the selector based on the actual next element
    await expect(page.locator('input:focus')).toBeVisible();
  });
});