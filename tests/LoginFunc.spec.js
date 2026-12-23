import { test,expect } from '@playwright/test';
import loginpage from '../pages/LoginPage';

test.only('Login Functionality Test',async ({page})=>{

await page.goto('https://www.saucedemo.com/');
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.click("#login-button");
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

});

test('Login Functionality Test POM 1',async ({page})=>{

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user','secret_sauce');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

});