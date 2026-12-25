import {test ,expect} from '@playwright/test';

test('purches and billing', async({page})=>{

    await page.goto("https://prime-bill-dev.web.app/");
    await page.getByRole('menuitem',{name:'Purchase'}).click();
    await page.locator("#rc-menu-uuid-99405-1-purchase-popup").nth(2).click();


    await page.waitForTimeout(50000);


    



    
})


// npx playwright test tests/testp.spec.ts --headed --project=chromium