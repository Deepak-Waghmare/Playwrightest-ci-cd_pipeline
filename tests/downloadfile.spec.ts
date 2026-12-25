import {test,expect} from '@playwright/test';

test("upload file",async({page})=>{


    await page.goto("https://app.thetestingacademy.com/playwright/widgets/upload-download");

    await page.locator("#single-upload").setInputFiles("C:\Users\hp\Downloads\sample-download.txt");

    await expect(page.getByText("sample-download.txt")).toBeVisible();







})

// npx playwright test tests/downloadfile.ts --headed 