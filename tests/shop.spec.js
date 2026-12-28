import {test, expect} from '../fixtures/pages.js';


test('add to cart', {tag :'@smoke'} ,async ({inventoryPage})=>
{
  await inventoryPage.goto();
  await inventoryPage.addToCart("Sauce Labs Bike Light");
  await expect(inventoryPage.cartBadge).toHaveText("1");
});

test('sort low to high', async ({inventoryPage})=>{
    
     await inventoryPage.goto();
    const prices = await inventoryPage.getItemsPrice();
    const sortedPrices = [...prices].sort((a,b)=>a-b);
    await inventoryPage.sortBy("lohi");
    const lohiPrices = await inventoryPage.getItemsPrice();
    expect(lohiPrices).toEqual(sortedPrices);
 
});

test('checkout', {tag :'@smoke'} , async({page, inventoryPage, cartPage, checkoutPage}) =>{
     
     await inventoryPage.goto();
     await inventoryPage.addToCart("Sauce Labs Bike Light");
     await inventoryPage.openCart();
     await expect(page).toHaveURL(/cart/)
     await expect(cartPage.items).toHaveText(["Sauce Labs Bike Light"]);

     await cartPage.checkout();

     await checkoutPage.enterDetails("Standard","User","390009");
     await checkoutPage.clickContinue();
     const {price, tax, total} = await checkoutPage.getAmt();
     expect(total).toBeCloseTo(price+tax,2);
     await checkoutPage.finish();
     await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");
});

test('remove item from cart', {tag:'@regression'}, async({inventoryPage, cartPage})=>{
      await inventoryPage.goto();
      await inventoryPage.addToCart("Sauce Labs Backpack");
      await expect(inventoryPage.cartBadge).toHaveText("1");
      await inventoryPage.openCart();
      await cartPage.removeItem();
      await expect(cartPage.items).not.toHaveText(["Sauce Labs Backpack"]);
      await (expect(inventoryPage.cartBadge)).toBeHidden();
});
