import {test ,expect}from '@playwright/test';

test("Multiple tabs",async({page,context})=>{

    await page.goto("https://pratititech.com/#digitized-across-industries");

    const promess=await context.waitForEvent('page');

    await page.getByText('Request Recording').click();

    const newpage=await promess;


   











})