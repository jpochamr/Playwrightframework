class LoginPage {

    //page specific class

    //constructor method ---> to initialise the object or class variables.

    //inside constructor method we have to define the locators page object repository

    constructor(page){

        this.page = page;

        this.usernameInput = page.locator("//input[@id='userName']");
        this.passwordInput = page.locator("//input[@id='password']");
        this.loginButton = page.locator("//button[@id='login']");


    }
    //operation methods

   // Navigate to the login page/**
    
    async navigateToLogin() {

        await this.page.goto("/login");
        
    }
    //login with valid username and password

    async login(username,password){

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
//we want to use it to write test code under test folder
 module.exports ={ LoginPage };