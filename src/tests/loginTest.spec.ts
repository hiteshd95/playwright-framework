import {test, expect} from '../fixtures/baseTest'
import LoginPage from '../pages/LoginPage';
import prodDecp from '../testdata/prodDescp.json'

let prodName:string = "Test.allTheThings() T-Shirt (Red)";

test("Login Test", async ( {page,log} ) => {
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
    test(`Add product to cart ${prod.prodDescp}`, async({page, log})=> {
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