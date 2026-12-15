import {Locator, Page} from '@playwright/test'
import HomePage from './HomePage'
import {Logger} from 'winston';

export default class LoginPage{
    private readonly page:Page;
    private readonly userNameInput:Locator;
    private readonly passwordInput:Locator;
    private readonly loginBtn:Locator;
    private readonly log:Logger;

    constructor(page:Page, log:Logger){
        this.page = page; 
        this.log = log;
        this.userNameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.getByPlaceholder("Password");
        this.loginBtn = page.getByRole("button", {name:"Login"});
    };

    async navigateToLoginPage(){
        await this.page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
        this.log.info("Navigated to store login page")
    };

    async fillUsername(username:string){
        await this.userNameInput.fill(username);
        this.log.info("Entered username");
    };

    async fillPassword(password:string){
        await this.passwordInput.fill(password);
        this.log.info("Entered password");
    };

    async clickLoginBtn(){
        await this.loginBtn.click()
        this.log.debug("Clicked login button")

        const homePage = new HomePage(this.page, this.log);
        return homePage;
    };
}