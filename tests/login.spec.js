
import {test, expect} from '../fixtures/pages.js';
import { CartPage } from '../pages/CartPage.js';
//import { loginPage } from '../pages/LoginPage.js';

test('valid login', async ({page, loginPage})=>{
    
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD)
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId("title")).toHaveText("Products");

});

test('locked out user', async ({loginPage})=>{

    await loginPage.goto();
    await loginPage.login("locked_out_user",process.env.SAUCE_PASSWORD);
    await expect(loginPage.error).toContainText("locked out");

});