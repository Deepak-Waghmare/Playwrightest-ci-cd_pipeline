import {test,expect,BrowserContext, chromium } from "@playwright/test";

test("Multiple broswers context",async({browser})=>{

test.setTimeout(60000);

//const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://orangehrm.com/");

//const newbroswer=await context.waitForEvent("page");

//await page.getByText('E-Books').first().click()

const [newpage]=await Promise.all([await context.waitForEvent("page"),await page.getByText('E-Books').click()]);

const pages=context.pages();

console.log(pages.length);

const titlw1 =await pages[0].title();
const title2 =await pages[1].title();

await page.bringToFront();















});