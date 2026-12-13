import {Page, Locator} from '@playwright/test'
import {Logger} from 'winston'

export default class CheckoutPage{
    private readonly page:Page;

    constructor(page:Page, log:Logger){
        this.page = page;
    };

    
}