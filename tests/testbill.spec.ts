import {Page,expect,test} from '@playwright/test';

test("Login page",async({page})=>{
//test.setTimeout(120000); 
await page.goto("https://prime-bill-dev.web.app/login");
await page.getByPlaceholder('Enter your username').fill('prathameshadmin');
await page.getByPlaceholder('Enter your password').fill('12345678');
await page.getByRole('button', { name: 'Sign in' }).click();
await page.getByRole('button', { name: 'Continue' }).click();

const inputotp:number= 123456;
const boxes=page.locator('//input[@class="ant-input ant-input-lg css-bci034 ant-input-outlined ant-otp-input"]');
await expect(boxes).toHaveCount(6);

for(let i=0;i<inputotp.toString().length;i++){
    await boxes.nth(i).fill(inputotp.toString()[i]);
}

await page.getByRole('button', { name: 'submit' }).click();
await expect (page).toHaveURL("https://prime-bill-dev.web.app/");

//await page.context().storageState({ path: 'playwright/.auth/user.json' } );
 page.getByRole('menuitem', { name: 'Purchase', exact: true });
 await page.getByRole('menuitem', { name: /^Bill/ }).click();
})

// npx playwright test tests/testbill.spec.ts --headed --project=chromium