import {Page,expect,test} from '@playwright/test';

test("Login page",async({page})=>{
test.setTimeout(120000); 
await page.goto("https://prime-bill-dev.web.app/login");
await page.locator('#userName').fill('prathameshadmin',{ timeout: 15000 });
await page.locator('#password').fill("12345678");
await page.getByRole('button', { name: 'Sign in' }).click({ timeout: 15000 });
await page.getByRole('button', { name: 'Continue' }).click();

const inputotp:number= 123456;
const boxes=page.locator('//input[@class="ant-input ant-input-lg css-bci034 ant-input-outlined ant-otp-input"]');
await expect(boxes).toHaveCount(6);

for(let i=0;i<inputotp.toString().length;i++){
    await boxes.nth(i).fill(inputotp.toString()[i]);
}

await page.getByRole('button', { name: 'submit' }).click();
await expect (page).toHaveURL("https://prime-bill-dev.web.app/");

await page.context().storageState({ path: 'playwright/.auth/user.json' } );

});
test.only('Create purchase bill', async ({ page }) => {
  test.setTimeout(120000);
 
  // 1. Open the app (already logged in) and the Purchase > Bill menu
  await page.goto('https://prime-bill-dev.web.app/dashboard');
 
  const purchaseMenu = page.getByRole('menuitem', { name: 'Purchase', exact: true });
  await page.getByRole('menuitem', { name: /^Bill/ }).click();
 
  // 2. Start a new purchase bill
  await page.getByRole('button', { name: '+ Purchase Bill' }).click();
 
  // 3. Select Account Head and Address (Ant Design selects)
  await pickAntOption(page, page.locator('#add-purchase-bill-form_accountHeadId'));
  await pickAntOption(page, page.locator('#add-purchase-bill-form_addressId'));
 
  // 4. Add item / model
  await page.getByRole('button', { name: 'Add Item/Model' }).click();
 
  const modal = page.locator('.ant-modal').last();
  await expect(modal).toBeVisible();
 
  // Tick only the first row's checkbox (not the select-all one in the header)
  await modal.locator('.ant-table-tbody .ant-checkbox-input').first().check();
 
  // Confirm button of the modal (change to the real button text if you know it)
  await modal.locator('.ant-modal-footer .ant-btn-primary').click();
 
  // 5. IMEI generation
  // "336" in the id is dynamic, so match the prefix
  await page.locator('[id^="cell-imei_list-"]').first().click();
  await page.getByRole('button', { name: 'Generate Random IMEIs' }).click();
  await page.getByRole('button', { name: 'Generate', exact: true }).click();
 
  // Large primary button after generating (use its real text if available)
  await page.locator('.ant-btn.ant-btn-primary.ant-btn-lg.w-auto').click();
 
  // 6. Submit the bill
  await page.locator('button[type="submit"]').first().click();
 
  // 7. Optional check: a success toast appears
  // await expect(page.locator('.ant-message-success')).toBeVisible();
});
 
// npx playwright test tests/purchase-bill.spec.ts --headed --project=chromium




// npx playwright test tests/Logintest.spec.ts --headed --project=chromium
// npx playwright test tests/auth.spec.ts --headed --project=chromium