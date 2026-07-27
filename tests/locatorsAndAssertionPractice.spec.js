const{test,expect}=require('@playwright/test');
const {loginPage}=require('../pageObject/loginPage')

test.describe('Locators',()=>{
    test.describe.configure({ mode: 'parallel' });
    test('Locators Practice1',async({page})=>{
        let loginPageObj =new loginPage(page);
        // Navigate with default wait until load state
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/", { waitUntil: 'networkidle' });
        
        // Playwright automatically waits for visibility with expect
        await expect(loginPageObj.login.first()).toBeEnabled();
        await expect(loginPageObj.signUpButton.first()).toBeVisible();
        await expect(loginPageObj.signUpButton.first()).toBeEnabled();
        await expect(loginPageObj.practiceButton).toBeEnabled();

        // Locating radio and visibility 
        await expect(loginPageObj.radioButton.first()).toBeVisible();
        await loginPageObj.radioButton.first().click();
        await expect(loginPageObj.radioButton.first()).toBeChecked();

        // Printing all links
        const allLinks = await page.locator('a').allTextContents();
        console.log("All links count:", allLinks.length);

        // Filtering and getting a particular element with filter method 
        let top=await page.locator('a').filter({hasText:'REST API'})
        await expect(top).toBeVisible();
    })
   
})