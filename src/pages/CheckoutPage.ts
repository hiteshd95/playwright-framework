import {Page, Locator} from '@playwright/test'
import {Logger} from 'winston'

export default class CheckoutPage{
    private readonly page:Page;
    private readonly log:Logger;
    private readonly checkoutPageTitle:Locator;
    private readonly firstNameField:Locator;
    private readonly lastNameField:Locator;
    private readonly zipcodeField:Locator;
    private readonly contBtn:Locator;
    private readonly finish:Locator;
    private readonly orderConfMsg:Locator;

    constructor(page:Page, log:Logger){
        this.page = page;
        this.log = log;
        this.checkoutPageTitle = page.locator(".page-title");
        this.firstNameField = page.getByPlaceholder("First Name");
        this.lastNameField = page.getByPlaceholder("Last Name");
        this.zipcodeField = page.getByPlaceholder("Zip/Postal Code");
        this.contBtn = page.getByRole("button", {name:"Continue"});
        this.finish = page.getByRole("button", {name:"Finish"});
        this.orderConfMsg = page.locator("h2[data-test='complete-header']");
    };

    async getCheckoutPageTitle():Promise<string>{
       return await this.checkoutPageTitle.innerText();
    };

    async enterBuyerDetails(firstName:string, lastName:string, zipcode:string){
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.zipcodeField.fill(zipcode);
    };

    async clickOnContinueBtn(){
        await this.contBtn.click();
    };

    async placeOrderBtn(){
        await this.finish.click();
    };

    async getOrderConfMsg():Promise<string>{
        return await this.orderConfMsg.innerText();
    }
}