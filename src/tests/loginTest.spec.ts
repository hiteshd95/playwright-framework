import {test, expect} from '../fixtures/baseTest'
import LoginPage from '../pages/LoginPage';

test("Login Test", async ( {page,log} ) => {
    test.setTimeout(120000)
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