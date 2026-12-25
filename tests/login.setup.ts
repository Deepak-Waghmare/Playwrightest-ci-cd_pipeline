import {test as setup,expect} from '@playwright/test';

setup("logintest",async ({page,context})=>{

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('[value="Login"]').click();
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await page.context().storageState({path:'PRACTICE/auth/user.json'});

})