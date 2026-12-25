// import { test, expect, Page } from '@playwright/test';

// // ---- Test data (move to .env / config in a real project) ----
// const BASE_URL = 'https://your-app-url.com/login'; // TODO: replace
// const USERNAME = 'your_username';                  // TODO: replace
// const PASSWORD = 'your_password';                  // TODO: replace
// const OTP = '123456';                              // any 6-digit number

// // ---- Simple Page Object ----
// class LoginPage {
//   constructor(private page: Page) {}

//   // TODO: adjust locators to match your application
//   usernameInput = () => this.page.locator('#username');
//   passwordInput = () => this.page.locator('#password');
//   loginButton   = () => this.page.getByRole('button', { name: /log\s?in|sign\s?in/i });

//   // Use ONE of these depending on how your OTP page is built:
//   otpSingleInput = () => this.page.locator('input[name="otp"], #otp');
//   otpBoxes       = () => this.page.locator('input.otp-box, input[maxlength="1"]');
//   verifyButton   = () => this.page.getByRole('button', { name: /verify|submit|continue/i });

//   async goto() {
//     await this.page.goto(BASE_URL);
//   }

//   async login(username: string, password: string) {
//     await this.usernameInput().fill(username);
//     await this.passwordInput().fill(password);
//     await this.loginButton().click();
//   }

//   async enterOtp(otp: string) {
//     // Case 1: a single input field for the whole OTP
//     if (await this.otpSingleInput().count() > 0) {
//       await this.otpSingleInput().first().fill(otp);
//       return;
//     }

//     // Case 2: six separate boxes (one digit each)
//     const boxes = this.otpBoxes();
//     await expect(boxes).toHaveCount(6);
//     for (let i = 0; i < otp.length; i++) {
//       await boxes.nth(i).fill(otp[i]);
//     }
//   }
// }

// test.describe('Login with OTP', () => {
//   test('user logs in with username/password and OTP and lands on dashboard', async ({ page }) => {
//     const loginPage = new LoginPage(page);

//     // 1. Open login page and submit credentials
//     await loginPage.goto();
//     await loginPage.login(USERNAME, PASSWORD);

//     // 2. Wait for OTP page
//     await expect(
//       loginPage.otpSingleInput().or(loginPage.otpBoxes().first())
//     ).toBeVisible();

//     // 3. Enter any 6-digit OTP
//     await loginPage.enterOtp(OTP);

//     // 4. Click verify only if the app doesn't auto-submit
//     if (await loginPage.verifyButton().isVisible().catch(() => false)) {
//       await loginPage.verifyButton().click();
//     }

//     // 5. Verify dashboard
//     await expect(page).toHaveURL(/dashboard/i);
//     // Optionally assert a dashboard element:
//     // await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
//   });
// });

//     await page.locator('.ant-menu-title-content ant-menu-title-content-with-extra').click()
//     await page.getByRole('button',{name : '+ Purchase Bill'}).click();
//     await page.locator('#add-purchase-bill-form_accountHeadId').selectOption('1');
//     await page.locator('.ant-select-selection-search-input').selectOption('1'); 


//      await page.getByRole('button',{name : 'Add Item/Model'}).click();
//      await page.locator('.ant-checkbox-input').check();
//      await page.locator('.ant-btn css-bci034 ant-btn-primary ant-btn-color-primary ant-btn-variant-solid').click();

//      await page.locator('#cell-imei_list-336').click();
//      await page.getByRole('button',{name : 'Generate Random IMEIs'}).click();
//      await page.getByRole('button',{name : 'Generate'}).click();
//      await page.locator('.ant-btn css-bci034 ant-btn-primary ant-btn-color-primary ant-btn-variant-solid ant-btn-lg w-auto').click();
//      await page.locator('(//button[@type="submit"])[1]').click();
