const{test,expect}=require('@playwright/test');
const {loginPage}=require('../pageObject/loginPage')

test.describe('Locators',()=>{
    test.describe.configure({ mode: 'parallel' });
    test('Locators Practice1',async({page})=>{
        let loginPageObj =new loginPage(page);
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        //await loginPageObj.loginButton.waitFor({state:'visible'});
        //await loginPageObj.loginButton.click();
        await loginPageObj.login.first().waitFor({state:'visible'});
        await expect(loginPageObj.login.first()).toBeEnabled();
        await expect(loginPageObj.signUpButton.first()).toBeVisible();
        await expect(loginPageObj.signUpButton.first()).toBeEnabled();
        await expect(loginPageObj.practiceButton).toBeEnabled();

        //locating radio and visiblity 
        await expect(loginPageObj.radioButton.first()).toBeVisible();
        await loginPageObj.radioButton.first().click();
        await expect(loginPageObj.radioButton.first()).toBeChecked();

        //printing all links
        console.log("printing all links");
        console.log(await page.locator('a').allTextContents());

        //filtering and getting a particuler element with filter method 
        let top=await page.locator('a').filter({hasText:'REST API'})
        await expect(top).toBeVisible();
    })
   
})