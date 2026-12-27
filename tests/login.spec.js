
import {test, expect} from '../fixtures/pages.js';
test.use({storageState : {cookies : [], origins : []}});
import data from '../test-data/users.json';

test('valid login', {tag : '@smoke'} , async ({page, loginPage})=>{
    
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD)
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId("title")).toHaveText("Products");

});

for(const user of data.invalidLogins){
test(`invalid login : ${user.name}`, {tag: '@regression'}, async({loginPage})=>{

    await loginPage.goto();
    await loginPage.login(user.username, user.password);
    await expect(loginPage.error).toContainText(user.message);

});
}