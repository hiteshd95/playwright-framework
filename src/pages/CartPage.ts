import {Locator, Page} from '@playwright/test'
import {Logger} from 'winston'
import CheckoutPage from './CheckoutPage';

export default class CartPage{
    private readonly page:Page;
    private readonly log:Logger;
    private readonly cartTitle:Locator;
    private readonly prodDescp:Locator;
    private readonly prodPrice:Locator;
    private readonly checkoutBtn:Locator;

    constructor(page:Page, log:Logger){
        this.page = page;
        this.log = log;
        this.cartTitle = page.locator(".page-title");
        this.prodDescp = page.locator(".cart-name");
        this.prodPrice = page.locator(".cart-price");
        this.checkoutBtn = page.getByRole("button", {name:"Checkout"});

    };

    async getCartTitle():Promise<string>{
        return await this.cartTitle.innerText();
    };

    async getProdDescpInCart():Promise<string>{
        return await this.prodDescp.innerText();
    };

    async getProdPriceInCart():Promise<string>{
        return (await this.prodPrice.innerText()).split("$")[1];
    };

    async goToCheckoutPage():Promise<CheckoutPage>{
        await this.checkoutBtn.click();

        const checkoutPage = new CheckoutPage(this.page, this.log);
        return checkoutPage;
    }


}