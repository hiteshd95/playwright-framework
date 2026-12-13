import {test, expect} from '@playwright/test'
import LoginPage from '../pages/LoginPage';

test("Login Test", async ( {page} ) => {
    test.setTimeout(120000)
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(process.env.std_username!);
    await loginPage.fillPassword(process.env.password!);
    const homePage = await loginPage.clickLoginBtn();
    expect(await homePage.getProductTitleText()).toBe("Products");
});