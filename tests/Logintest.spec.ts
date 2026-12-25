
import {Page,expect,test} from '@playwright/test';

test("Login page",async({page})=>{

await page.goto("https://prime-bill-dev.web.app/login");
await page.locator('#userName').fill('prathameshadmin');
await page.locator('#password').fill('12345678');
await page.getByRole('button', { name: 'Sign in' }).click();
await page.getByRole('button', { name: 'Continue' }).click();

/*
const otp = '123456';
const boxes = page.locator('//input[@class="ant-input ant-input-lg css-bci034 ant-input-outlined ant-otp-input"]');
//const boxes = page.locator('input.ant-input.ant-input-lg.css-bci034.ant-input-outlined.ant-otp-input');

await expect(boxes).toHaveCount(6);

for (let i = 0; i < otp.length; i++) {
  await boxes.nth(i).fill(otp[i]);

}
*/

const inputotp:number= 123456;
const boxes=page.locator('//input[@class="ant-input ant-input-lg css-bci034 ant-input-outlined ant-otp-input"]');
await expect(boxes).toHaveCount(6);

for(let i=0;i<inputotp.toString().length;i++){
    await boxes.nth(i).fill(inputotp.toString()[i]);
}


await page.getByRole('button', { name: 'submit' }).click();
await expect (page).toHaveURL("https://prime-bill-dev.web.app/");


})



// npx playwright test tests/Logintest.spec.ts --headed --project=chromium