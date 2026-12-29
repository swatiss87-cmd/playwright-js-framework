
import { test, expect} from '../fixtures/pages.js';
import { checkOut } from '../utils/sauceDemoHelpers.js';
import data from '../test-data/checkout.json';

test.beforeEach( async ({page, inventoryPage, cartPage})=>{
    await checkOut(page, inventoryPage, cartPage);
});

for(const option of data.invalidcheckouts){
    test(`invalid checkouts : ${option.name}`, {tag:'@regression'}, async({page,checkoutPage})=>{
         //   await expect(checkoutPage.title).toContainText("Checkout: Your Information");
            await expect(page).toHaveURL(/checkout-step-one/);
            await checkoutPage.enterDetails(option.firstName, option.lastName, option.postalcode);
            await checkoutPage.clickContinue();
            await expect(checkoutPage.error).toContainText(option.message);
    })
}
