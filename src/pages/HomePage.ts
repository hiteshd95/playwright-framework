import {Locator, Page, expect} from '@playwright/test'
import {Logger} from 'winston'

export default class HomePage{
    private readonly page:Page;
    private readonly productsTitle:Locator;
    private readonly skuTile:Locator;
    prodName:string = "";
    private readonly log:Logger;
    private readonly cartCount:Locator;


    constructor(page:Page, log:Logger){
        this.page = page;
        this.log = log;
        this.productsTitle = page.locator(".page-title");
        this.skuTile = page.locator(".inventory-item");
        this.cartCount = page.locator(".cart-badge");
    };

    async getProductTitleText():Promise<string>{
        return this.productsTitle.innerText();
    };

    async addToCart(prodName:string){
        this.prodName = prodName;
        const prodCard = this.skuTile.filter({hasText:prodName});
        await prodCard.getByRole("button", {name: "Add to cart"}).click();
        this.log.debug("Clicked Add to Cart button")
    };

    async verifyAddToCartBtnStateChange():Promise<string>{
        const prodCard = this.skuTile.filter({hasText:this.prodName});
        const prodCtaBtnText = await prodCard.locator(".item-btn").innerText();
        return prodCtaBtnText;
    };

    async verifyCartCount():Promise<string>{
        const noOfItemsInCart:string = await this.cartCount.innerText();
        return noOfItemsInCart;
    };

    async getProdPrice(prodName:string):Promise<string>{
        const prodCard = this.skuTile.filter({hasText:this.prodName});
        const prodPrice = (await prodCard.locator(".item-price").innerText()).split("$");
        this.log.info(`Price of ${prodName} (${prodPrice}) fetched`);
        return prodPrice[1];
    };
}