
export class InventoryPage{
    /**@param {import('@playwright/test').Page} page */

    constructor(page){
        this.page =page;
        this.inventoryitem = page.getByTestId("inventory-item");
        this.sortinv = page.getByTestId("product-sort-container");
        this.itemprice = page.getByTestId("inventory-item-price");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.cartLink = page.getByTestId("shopping-cart-link");
       
    }

    async goto(){
        await this.page.goto("/inventory.html");
        }

    async sortBy(option){
        await this.sortinv.selectOption(option);
    }    

    async addToCart(productName){
        await this.inventoryitem.filter({hasText : productName}).getByRole("button",{name : "Add to cart"}).click();

    }

    async getItemsPrice(){
       const allprices =  await this.itemprice.allTextContents();
       return allprices.map( p => parseFloat(p.replace(/[^0-9.-]/g,'')));

    }
    
    async openCart(){
        await this.cartLink.click();
    }

    
}