import {Locator, Page, expect} from '@playwright/test'
import {Logger} from 'winston'

export default class HomePage{
    private readonly page:Page;
    private readonly productsTitle:Locator;


    constructor(page:Page){
        this.page = page;
        this.productsTitle = page.locator(".page-title");

    };

    async getProductTitleText():Promise<string>{
        return this.productsTitle.innerText();
    };
}