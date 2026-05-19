import { test, expect } from '@playwright/test';

test('product in Vtiger', async ({ page }) =>{
    await page.goto('https://your-vtiger-url.com');
  await page.fill('input[name="username"]', 'admin'); 
  await page.fill('input[name="password"]', 'admin'); 
  await page.click('button[type="submit"]').click()

  await page.locator('//a[text()="Organizations"]').click()
    await page.locator('//img[@alt="Create Organization..."]').click()
    await page.locator('[name="accountname"]').fill(organisationName)
    await page.locator('[name="email"]').fill(orgemail)
    await page.locator('[name="ship_street"]').fill(address)
    await page.locator('//input[@accesskey="S"]').click()

    await page.locator('[src="themes/softed/images/user.PNG"]').click()
    await page.locator('//a[text()="Sign Out"]').click()
})