
export class CheckoutPage{
  /** @param { import ('@playwright/test').Page} page */
    constructor(page){
        this.page = page;
        this.title =page.getByTestId("title");
        this.firstName=page.getByTestId("firstName");
        this.lastName=page.getByTestId("lastName");
        this.postcode=page.getByTestId("postalCode");
        this.error=page.getByTestId('error');
        this.continueBtn=page.getByRole("button",{name:"Continue"});
        this.itemName=page.getByTestId("inventory-item-name");
        this.finishBtn=page.getByRole("button",{name:"Finish"});
        this.itemPrice=page.getByTestId("subtotal-label");
        this.taxamt=page.getByTestId("tax-label");
        this.totalamt=page.getByTestId("total-label");
        this.completeHeader=page.getByTestId("complete-header");
        this.checkoutYourInfo=page.getByTestId("title")

    }

    async enterDetails(first, last, postcode){
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postcode.fill(postcode);
    }

    async clickContinue(){
        await this.continueBtn.click();
    }

    async finish() {
  await this.finishBtn.click();
}

    async getAmt(){
        const price = parseFloat((await this.itemPrice.innerText()).replace(/[^0-9.-]/g,''));
        const tax = parseFloat((await this.taxamt.innerText()).replace(/[^0-9.-]/g,''));
        const total = parseFloat((await this.totalamt.innerText()).replace(/[^0-9.-]/g,''));
        return {price, tax, total} ;
    }



}