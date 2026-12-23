

export class LoginPage{
    /** @param {import ('@playwright/test').Page} page */
    constructor(page){
        this.page = page;  
        this.username=page.getByPlaceholder('Username');
        this.password=page.getByPlaceholder('Password');
        this.loginbtn=page.getByTestId("login-button");
        this.error=page.getByTestId('error-button');
    }
    
    async goto(){
        await this.page.goto('/');

    }

    async login(user,pwd){
        await this.username.fill(user);
        await this.password.fill(pwd);
        await this.loginbtn.click();
    }


}