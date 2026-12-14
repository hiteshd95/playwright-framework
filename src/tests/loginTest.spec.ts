import {test, expect} from '../fixtures/baseTest'
import LoginPage from '../pages/LoginPage';
import prodDecp from '../testdata/prodDescp.json'
import {faker} from '@faker-js/faker';
import { generateUserIdentity, GenerateUserIdentity } from '../utils/DataGeneratorUtil';

let prodName:string = "Test.allTheThings() T-Shirt (Red)";

test.skip("Login Test", async ( {page,log} ) => {
    test.setTimeout(30000)
    const loginPage = new LoginPage(page, log);

    log.info("Opening store login page")
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(process.env.std_username!);
    await loginPage.fillPassword(process.env.password!);
    const homePage = await loginPage.clickLoginBtn();
    log.info("User logged in successfully")
    expect(await homePage.getProductTitleText()).toBe("Products");
    log.info("Products title displayed in home page")
});

for(const prod of prodDecp){
    test.skip(`Add product to cart ${prod.prodDescp}`, async({page, log})=> {
        test.setTimeout(30000)
        const loginPage = new LoginPage(page, log);

        log.info("Opening store login page")
        await loginPage.navigateToLoginPage();
        await loginPage.fillUsername(process.env.std_username!);
        await loginPage.fillPassword(process.env.password!);
        const homePage = await loginPage.clickLoginBtn();
        log.info("User logged in successfully");
        expect(await homePage.getProductTitleText()).toBe("Products");
        log.info("Products title displayed in home page");

        await homePage.addToCart(prod.prodDescp);
        const prodCtaBtnText:string = await homePage.verifyAddToCartBtnStateChange();
        expect(prodCtaBtnText).toBe("Remove");
        log.info(`${prodName} added to cart`);
        expect(await homePage.verifyCartCount()).toBe("1");
    });
};

test("Validate user navigates to cart page", async({page, log}) =>{
    test.setTimeout(30000)
    const loginPage = new LoginPage(page, log);

    log.info("Opening store login page")
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(process.env.std_username!);
    await loginPage.fillPassword(process.env.password!);
    const homePage = await loginPage.clickLoginBtn();
    log.info("User logged in successfully");

   const cartPage = await homePage.goToCartPage();
   const cartTitle:String = await cartPage.getCartTitle();
   expect(cartTitle).toBe("Your Cart");
});

test("Add product to cart and validate product details in cart page", async({page, log}) => {
    test.setTimeout(30000)
    const loginPage = new LoginPage(page, log);

    log.info("Opening store login page")
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(process.env.std_username!);
    await loginPage.fillPassword(process.env.password!);
    const homePage = await loginPage.clickLoginBtn();
    log.info("User logged in successfully");

    expect(await homePage.getProductTitleText()).toBe("Products");
    log.info("Products title displayed in home page");


    const prodPriceInHome:string = await homePage.getProdPrice(prodName);

    await homePage.addToCart(prodName);
    const prodCtaBtnText:string = await homePage.verifyAddToCartBtnStateChange();
    expect(prodCtaBtnText).toBe("Remove");
    log.info(`${prodName} added to cart`);
    expect(await homePage.verifyCartCount()).toBe("1");

    const cartPage = await homePage.goToCartPage();
    const cartTitle:String = await cartPage.getCartTitle();
    expect(cartTitle).toBe("Your Cart");

    const prodDescpInCart:string = await cartPage.getProdDescpInCart();
    expect(prodDescpInCart).toBe(prodName);

    const prodPriceInCart:string = await cartPage.getProdPriceInCart();
    expect(prodPriceInCart).toBe(prodPriceInHome);
    log.info(`${prodName} successfully added to cart`);
});

test("Place order", async({page, log}) => {
    test.setTimeout(30000);
    const {firstName, lastName, zipcode} = generateUserIdentity();
    const loginPage = new LoginPage(page, log);

    log.info("Opening store login page")
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(process.env.std_username!);
    await loginPage.fillPassword(process.env.password!);
    const homePage = await loginPage.clickLoginBtn();
    log.info("User logged in successfully");

    expect(await homePage.getProductTitleText()).toBe("Products");
    log.info("Products title displayed in home page");


    const prodPriceInHome:string = await homePage.getProdPrice(prodName);

    await homePage.addToCart(prodName);
    const prodCtaBtnText:string = await homePage.verifyAddToCartBtnStateChange();
    expect(prodCtaBtnText).toBe("Remove");
    log.info(`${prodName} added to cart`);
    expect(await homePage.verifyCartCount()).toBe("1");

    const cartPage = await homePage.goToCartPage();
    const cartTitle:String = await cartPage.getCartTitle();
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