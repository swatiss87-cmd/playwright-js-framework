import {test, expect} from '../fixtures/pages.js';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


test.beforeEach(async({page, loginPage})=>
{
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId("title")).toHaveText("Products");

} );

test('add to cart', async ({inventoryPage})=>
{
  await inventoryPage.goto();
  await inventoryPage.addToCart("Sauce Labs Bike Light");
  await expect(inventoryPage.cartBadge).toHaveText("1");
});

test('sort low to high', async ({inventoryPage})=>{
    
    const prices = await inventoryPage.getItemsPrice();
    const sorted_prices = [...prices].sort((a,b)=>a-b);
    await inventoryPage.sortinventory("lohi");
    const lohi_prices = await inventoryPage.getItemsPrice();
    expect(lohi_prices).toEqual(sorted_prices);
 
});

test('checkout', async({page, inventoryPage, cartPage, checkoutPage}) =>{
     
     await inventoryPage.addToCart("Sauce Labs Bike Light");
     await inventoryPage.openCart();
     await expect(page).toHaveURL(/cart/)
     await expect(cartPage.item).toHaveText(["Sauce Labs Bike Light"]);

     await cartPage.checkout();

     await checkoutPage.enterdetails("Standard","User","390009");
     await checkoutPage.clickContinue();
     const {price, tax, total} = await checkoutPage.getAmt();
     expect(price+tax, 2).toBeCloseTo(total, 2);
     await checkoutPage.finishBtn.click();
     await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");


});
