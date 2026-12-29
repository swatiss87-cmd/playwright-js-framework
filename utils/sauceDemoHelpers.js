import {expect} from '@playwright/test';

export async function checkOut(page, inventoryPage, cartPage){

     await inventoryPage.goto();
     await inventoryPage.addToCart("Sauce Labs Bike Light");
     await inventoryPage.openCart();
     await expect(page).toHaveURL(/cart/)
     await expect(cartPage.items).toHaveText(["Sauce Labs Bike Light"]);

     await cartPage.checkout();
}