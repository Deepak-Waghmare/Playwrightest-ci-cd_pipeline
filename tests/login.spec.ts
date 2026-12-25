import {test,expect} from '@playwright/test';

test('Add to cart product',async ({page})=>{

    await page.goto('https://www.saucedemo.com/inventory.html');

    await page.waitForTimeout(3000);


    await page.locator('#add-to-cart-sauce-labs-backpack').click();



})



test('loginteste',async ({page})=>{

    await page.goto('https://www.saucedemo.com/inventory.html');
 
    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('.shopping_cart_link').click();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await page.locator('#remove-sauce-labs-backpack').click();


    
// npx playwright test tests/login.spec.ts --headed --project=chromium


})