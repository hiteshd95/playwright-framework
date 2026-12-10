import {Locator, Page} from '@playwright/test'
import HomePage from './HomePage'

export default class LoginPage{
    private readonly page:Page;
    private readonly userNameInput:Locator;
    private readonly passwordInput:Locator;
    private readonly loginBtn:Locator;

    constructor(page:Page){
        this.page = page;
        this.userNameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.getByPlaceholder("Password");
        this.loginBtn = page.getByRole("button", {name:"Login"});
    };

    async navigateToLoginPage(){
        await this.page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    };

    async fillUsername(username:string){
        await this.userNameInput.fill(username);
    };

    async fillPassword(password:string){
        await this.passwordInput.fill(password);
    };

    async clickLoginBtn(){
        await this.loginBtn.click()
        .catch((error) => {
            console.error(`Error clicking login button: ${error}`)
        });

        const homePage = new HomePage(this.page);
        return homePage;
    };
}