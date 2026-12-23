
import {test, expect} from '../fixtures/pages.js';
import { CartPage } from '../pages/CartPage.js';
//import { loginPage } from '../pages/LoginPage.js';

test('valid login', async ({page, loginPage})=>{
    
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD)
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId("title")).toHaveText("Products");

});

test('locked out user', async ({page, loginPage})=>{

    await loginPage.goto();
    await loginPage.login("locked_out_user","secret_sauce");
    await expect(page.getByTestId("error")).toContainText("locked out");

});