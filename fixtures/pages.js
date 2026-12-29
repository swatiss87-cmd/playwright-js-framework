import{test as base,expect} from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage.js';
import{ InventoryPage } from '../pages/InventoryPage.js';
import{ CheckoutPage } from '../pages/CheckoutPage.js';
import{ CartPage } from '../pages/CartPage.js';
import{ MenuPage } from '../pages/MenuPage.js';


/**
 * @type {import('@playwright/test').TestType<{
 *   loginPage: import('../pages/LoginPage.js').LoginPage,
 *   inventoryPage: import('../pages/InventoryPage.js').InventoryPage,
 *   checkoutPage: import('../pages/CheckoutPage.js').CheckoutPage,
 *   cartPage: import('../pages/CartPage.js').CartPage,
 *   menuPage: import('../pages/MenuPage.js').MenuPage,
 * }, {}>}
 */

export const test = base.extend({
    loginPage : async ({page},use)=>{
                await use(new LoginPage(page));
            },

    inventoryPage : async ({page}, use)=>{
                    await use(new InventoryPage(page));
            },
    checkoutPage : async ({page}, use)=>{
                   await use(new CheckoutPage(page));
            },
    cartPage : async ({page}, use) =>{
               await use(new CartPage(page));
    },   
    menuPage : async ({page},use) =>{
              await use(new MenuPage(page))
    },             

})

export{ expect};