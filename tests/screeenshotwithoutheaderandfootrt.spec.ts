import {test,expect} from "@playwright/test";

test("Screenshot without header and footer",async({page})=>{


    await page.goto("https://www.amazon.com/");

    await page.addStyleTag({content: 'header, footer { display: none }'});

    await page.screenshot({path:"Screenshot1.png"});
    await page.screenshot({path:"Screenshot2.png",fullPage:true});

    await page.screenshot({path:"Screenshot3.png",fullPage:true,mask: [page.locator('header'), page.locator('footer')],maskColor: '#FFFFFF',});

    await page.screenshot({path:"screenshot3.png",fullPage:true,mask:[page.locator('header'),page.locator('footer')],maskColor:'#FFFFFF',});




})

// npx playwright test tests/screeenshotwithoutheaderandfootrt.spec.ts --headed