import {test as base} from './baseTest';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

type AuthFixtures = {
    homePage :HomePage;
};

export const test = base.extend<AuthFixtures>({
    homePage: async({page, log}, use) => {
        const loginPage = new LoginPage(page, log);
        log.info("Opening store login page")
        await loginPage.navigateToLoginPage();
        await loginPage.fillUsername(process.env.std_username!);
        await loginPage.fillPassword(process.env.password!);
        const homePage = await loginPage.clickLoginBtn();
        log.info("User logged in successfully")
        await use(homePage);
    },
});

export { expect } from './baseTest';
