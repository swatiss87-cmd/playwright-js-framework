import {test, expect} from '../fixtures/pages.js';


test('add to cart', async ({inventoryPage})=>
{
  await inventoryPage.goto();
  await inventoryPage.addToCart("Sauce Labs Bike Light");
  await expect(inventoryPage.cartBadge).toHaveText("1");
});

test('sort low to high', async ({inventoryPage})=>{
    
     await inventoryPage.goto();
    const prices = await inventoryPage.getItemsPrice();
    const sorted_prices = [...prices].sort((a,b)=>a-b);
    await inventoryPage.sortinventory("lohi");
    const lohi_prices = await inventoryPage.getItemsPrice();
    expect(lohi_prices).toEqual(sorted_prices);
 
});

test('checkout', async({page, inventoryPage, cartPage, checkoutPage}) =>{
     
     await inventoryPage.goto();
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
