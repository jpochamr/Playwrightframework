
import {test,expect} from '@playwright/test';
const {LoginPage}=require('../pages/LoginPage');
const {BooksPage}=require('../pages/BooksPage');

test("Verify Login and Books Page Dashboard on Local Chrome",async({page})=>{

    const loginPage=new LoginPage();
    const booksPage=new BooksPage();

    // Fetch credentials securely 
// loaded via dotenv process
const username =process.env.USER_NAME;
const password =process.env.PASSWORD;

//execution flow

 await loginPage.navigateToLogin();
    await loginPage.login(username,password);

    // Post-Login Validations
    await page.waitForTimeout(3000);
    
    const displayedUser =await booksPage.getUserNameText();
    const logOutBUttonTitle=await booksPage.getLogOutbuttonTitle();

// add asserstions 
  expect(displayedUser).toBe(username);
  expect(logOutBUttonTitle).toBe("Logout");

})