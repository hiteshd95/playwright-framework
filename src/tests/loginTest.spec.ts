import {test, expect} from '@playwright/test'
import LoginPage from '../pages/LoginPage';

test("Login Test", async ( {page} ) => {
    test.setTimeout(120000)
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("standard_user");
    await loginPage.fillPassword("tta_secret");
    const homePage = await loginPage.clickLoginBtn();
    expect(await homePage.getProductTitleText()).toBe("Products");
});