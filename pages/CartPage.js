export class CartPage{
  /**@param {import('@playwright/test').Page} page */
  constructor(page){
      this.page=page;
      this.items=page.getByTestId("inventory-item-name");
      this.checkoutButton = page.getByRole("button",{name : "Checkout"});
      this.remove= page.getByRole("button", {name: "Remove"});
  }

  async goto(){
    await this.page.goto("/cart.html");
  }

 async checkout(){
    await this.checkoutButton.click();
 }

 async removeItem(){
       await this.remove.click();
    }
}
