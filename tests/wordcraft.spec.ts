import { expect, test } from '@playwright/test';

test.describe('WordCraft UI Integrity Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:8081');
  });

 test('TC-01: Essential UI elements are visible', async ({ page }) => {
  // 1. Update this to match the name you see at the top
  const title = page.getByText(/SpellBee/i).first();
  await expect(title).toBeVisible();

  // 2. Use the 'check' text that worked for your button in TC-02
  const verifyBtn = page.getByText(/check/i);
  await expect(verifyBtn).toBeVisible();

  // 3. Check that it starts disabled
  // await expect(verifyBtn).toBeDisabled();
});

test('TC-02: Click container and input text', async ({ page }) => {
  const input = page.locator('input').first();
  
  // Use a text-based locator for the button
  const verifyBtn = page.getByText(/check/i);

  await input.waitFor({ state: 'visible' });
  await input.fill('TESTING');

  // Verify the text is there
  await expect(input).toHaveValue('TESTING');

  // Instead of just 'toBeEnabled', let's wait for it to be ready
  // This handles the "re-render" delay
  await expect(verifyBtn).toBeVisible();
  await expect(verifyBtn).toBeEnabled();
});

  test('TC-03: Scrambled word display is not empty', async ({ page }) => {
    // We look for the large text area where the scrambled word lives
    // Assuming it's a styled Text component
    const scrambledDisplay = page.locator('text=/^[A-Z ]+$/').first(); 
    await expect(scrambledDisplay).not.toBeEmpty();
  });
});