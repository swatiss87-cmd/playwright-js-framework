export class CartPage{
  /**@param {import('@playwright/test').Page} page */
  constructor(page){
      this.page=page;
      this.item=page.getByTestId("inventory-item-name");
      this.checkoutbtn = page.getByRole("button",{name : "Checkout"});

  }

  async goto(){
    await this.page.goto("/cart.html");
  }

 async checkout(){
    await this.checkoutbtn.click();
 }
}
