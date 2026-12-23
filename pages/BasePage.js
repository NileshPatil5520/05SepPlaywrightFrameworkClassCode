import { test,expect } from '@playwright/test';
import loginPage from '../pages/LoginPage';


test.only('Login Functionality Test POM',async ({page})=>{

//Application Login Page URL
await page.goto('https://www.saucedemo.com/');

//fill the username and password fields and click on login button
await page.locator("#user-name").fill("standard_user");
await page.locator("#passwor").fill("secret_sauce");

//click on login button
await page.click('#login-button');

//Assertion to verify that the user is navigated to the correct page after login
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');


});


test('Login Functionality Test POM1',async ({page})=>{
 const login = new loginPage(page);
 await login.open();
 await login.login('standard_user','secret_sauce');
 await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

});