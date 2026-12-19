import {test, expect} from '../fixtures/loginFixture'
import prodDecp from '../testdata/prodDescp.json';
import { generateUserIdentity } from '../utils/DataGeneratorUtil';

const prodName:string = "Test.allTheThings() T-Shirt (Red)";

test("Login Test", async ( {homePage, log} ) => {
    expect(await homePage.getProductTitleText()).toBe("Products");
    log.info("Products title displayed in home page")
});

for(const prod of prodDecp){
    test(`Add product to cart ${prod.prodDescp}`, async({homePage, log})=> {
        expect(await homePage.getProductTitleText()).toBe("Products");
        log.info("Products title displayed in home page");

        await homePage.addToCart(prod.prodDescp);
        const prodCtaBtnText:string = await homePage.verifyAddToCartBtnStateChange();
        expect(prodCtaBtnText).toBe("Remove");
        log.info(`${prodName} added to cart`);
        expect(await homePage.verifyCartCount()).toBe("1");
    });
};

test("Validate user navigates to cart page", async({homePage, log}) =>{
   const cartPage = await homePage.goToCartPage();
   const cartTitle:string = await cartPage.getCartTitle();
   expect(cartTitle).toBe("Your Cart");
   log.info("Cart title is displayed")
});

test("Add product to cart and validate product details in cart page", async({homePage, log}) => {
    expect(await homePage.getProductTitleText()).toBe("Products");
    log.info("Products title displayed in home page");

    const prodPriceInHome:string = await homePage.getProdPrice(prodName);

    await homePage.addToCart(prodName);
    const prodCtaBtnText:string = await homePage.verifyAddToCartBtnStateChange();
    expect(prodCtaBtnText).toBe("Remove");
    log.info(`${prodName} added to cart`);
    expect(await homePage.verifyCartCount()).toBe("1");

    const cartPage = await homePage.goToCartPage();
    const cartTitle:string = await cartPage.getCartTitle();
    expect(cartTitle).toBe("Your Cart");

    const prodDescpInCart:string = await cartPage.getProdDescpInCart();
    expect(prodDescpInCart).toBe(prodName);

    const prodPriceInCart:string = await cartPage.getProdPriceInCart();
    expect(prodPriceInCart).toBe(prodPriceInHome);
    log.info(`${prodName} successfully added to cart`);
});

test("Place order", async({homePage, log}) => {
    const {firstName, lastName, zipcode} = generateUserIdentity();

    expect(await homePage.getProductTitleText()).toBe("Products");
    log.info("Products title displayed in home page");

    const prodPriceInHome:string = await homePage.getProdPrice(prodName);

    await homePage.addToCart(prodName);
    const prodCtaBtnText:string = await homePage.verifyAddToCartBtnStateChange();
    expect(prodCtaBtnText).toBe("Remove");
    log.info(`${prodName} added to cart`);
    expect(await homePage.verifyCartCount()).toBe("1");

    const cartPage = await homePage.goToCartPage();
    const cartTitle:string = await cartPage.getCartTitle();
    expect(cartTitle).toBe("Your Cart");

    const prodDescpInCart:string = await cartPage.getProdDescpInCart();
    expect(prodDescpInCart).toBe(prodName);

    const prodPriceInCart:string = await cartPage.getProdPriceInCart();
    expect(prodPriceInCart).toBe(prodPriceInHome);
    log.info(`${prodName} successfully added to cart`);

    const checkoutPage = await cartPage.goToCheckoutPage();
    const checkoutPageTitle = await checkoutPage.getCheckoutPageTitle();
    expect(checkoutPageTitle).toBe("Checkout: Your Information");
    log.info("User is in checkout Page");


    await checkoutPage.enterBuyerDetails(firstName,lastName, zipcode);
    log.info("User has entered user details in checkout page");
    await checkoutPage.clickOnContinueBtn();
    await checkoutPage.placeOrderBtn();
    const orderConfMsg = await checkoutPage.getOrderConfMsg();
    expect(orderConfMsg).toBe("Thank you for your order!");
    log.info(`Order placed successfully with Name: ${firstName} ${lastName} & zipcode: ${zipcode}`);
});