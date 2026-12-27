import {test as setup, expect} from '../fixtures/pages.js';

/** @param {import ('@playwright/test').Page} page */
   
setup('login once and save storageState', async({page, loginPage})=>{

    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER,process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await page.context().storageState({path : '.auth/user.json'});
});