# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: bookStore.spec.js >> Verify Login and Books Page Dashboard on Local Chrome
- Location: tests\bookStore.spec.js:6:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'locator')
```

# Test source

```ts
  1  | class LoginPage {
  2  | 
  3  |     //page specific class
  4  | 
  5  |     //constructor method ---> to initialise the object or class variables.
  6  | 
  7  |     //inside constructor method we have to define the locators page object repository
  8  | 
  9  |     constructor(page){
  10 | 
  11 |         this.page = page;
  12 | 
> 13 |         this.usernameInput = page.locator("//input[@id='userName']");
     |                                   ^ TypeError: Cannot read properties of undefined (reading 'locator')
  14 |         this.passwordInput = page.locator("//input[@id='password']");
  15 |         this.loginButton = page.locator("//button[@id='login']");
  16 | 
  17 | 
  18 |     }
  19 |     //operation methods
  20 | 
  21 |    // Navigate to the login page/**
  22 |     
  23 |     async navigateToLogin() {
  24 | 
  25 |         await this.page.goto("/login");
  26 |         
  27 |     }
  28 |     //login with valid username and password
  29 | 
  30 |     async login(username,password){
  31 | 
  32 |         await this.usernameInput.fill(username);
  33 |         await this.passwordInput.fill(password);
  34 |         await this.loginButton.click();
  35 |     }
  36 | }
  37 | //we want to use it to write test code under test folder
  38 |  module.exports ={ LoginPage };
```