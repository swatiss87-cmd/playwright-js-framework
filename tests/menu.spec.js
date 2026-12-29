import {test, expect} from '../fixtures/pages.js';

test('logout test', {tag : '@regression'}, async({page,loginPage, menuPage, inventoryPage})=>{

    await inventoryPage.goto();
    await menuPage.menuButtonClick();
    await menuPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).not.toHaveURL(/inventory/);

});