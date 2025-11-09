const { test, expect } = require('@playwright/test');

test.describe('Calculator E2E Tests', () => {
  test('should load calculator page successfully', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page).toHaveTitle(/Simple Calculator/);

    // Check calculator is visible
    const display = page.locator('#display');
    await expect(display).toBeVisible();

    // Check initial value
    const value = await display.inputValue();
    expect(value).toBe('0');
  });

  test('should perform basic addition', async ({ page }) => {
    await page.goto('/');

    // Wait for page to be fully loaded
    await page.waitForSelector('#display');

    // Click 2 + 3 =
    await page.click('button[data-value="2"]');
    await page.click('button[data-op="add"]');
    await page.click('button[data-value="3"]');
    await page.click('button.equals');

    // Check result
    const display = page.locator('#display');
    const value = await display.inputValue();
    expect(value).toBe('5');
  });

  test('should clear display', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#display');

    // Enter some numbers
    await page.click('button[data-value="9"]');
    await page.click('button[data-value="9"]');

    // Clear
    await page.click('button.clear');

    // Check display is reset
    const display = page.locator('#display');
    const value = await display.inputValue();
    expect(value).toBe('0');
  });

  test('should handle division by zero', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#display');

    // Click 5 / 0 =
    await page.click('button[data-value="5"]');
    await page.click('button[data-op="divide"]');
    await page.click('button[data-value="0"]');
    await page.click('button.equals');

    // Check error is displayed
    const display = page.locator('#display');
    const value = await display.inputValue();
    expect(value).toContain('Error');
  });

  test('should have no console errors', async ({ page }) => {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForSelector('#display');

    // Interact with calculator
    await page.click('button[data-value="1"]');
    await page.click('button[data-op="add"]');
    await page.click('button[data-value="1"]');
    await page.click('button.equals');

    expect(errors).toHaveLength(0);
  });
});
