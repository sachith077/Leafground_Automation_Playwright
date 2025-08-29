const { test, expect, chromium } = require('@playwright/test');

test.describe('Button Example Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Launch browser with specific viewport size
    await page.setViewportSize({ width: 800, height: 600 });
    await page.goto('https://www.leafground.com/button.xhtml');
  });

  test('button tests', async ({ page }) => {
    // 1) Click and Confirm title
    await page.locator('//button[@id="j_idt88:j_idt90"]').click();
    await expect(page).toHaveTitle('Dashboard');
    
    // 2) Find the position of the Submit button
    await page.goBack();
    const submitButton = page.locator('#j_idt88\\:j_idt94');
    const boundingBox = await submitButton.boundingBox();
    const x = boundingBox.x;
    const y = boundingBox.y;
    console.log(`X position is: ${x}, Y position is: ${y}`);

    // 3) Find the Save button color
    const saveButton = page.locator('#j_idt88\\:j_idt96');
    const color = await saveButton.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });
    console.log(`Button color is: ${color}`);

    // 4) Find the height and width of this button
    const sizeButton = page.locator('#j_idt88\\:j_idt98');
    const buttonSize = await sizeButton.boundingBox();
    const height = buttonSize.height;
    const width = buttonSize.width;
    console.log(`Height: ${height}, Width: ${width}`);
  });
});
