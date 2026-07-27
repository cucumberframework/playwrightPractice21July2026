const{test,expect}=require('@playwright/test');
const{webTablepage}=require('../pageObject/webTablepage');
test.describe("Webtable Eg",()=>{

    test('Webtable complete flow',async({page})=>{
        let webtable= new webTablepage(page);
        // Navigate with explicit wait for network idle
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/", { waitUntil: 'networkidle' });
        
        // Wait for the table to be visible instead of hardcoded timeout
        await expect(webtable.webtableCourses).toBeVisible();
        
        // Get all rows
        let allRowsElement = webtable.allCoursesRows;
        
        // Filter for the specific row with price 35
        let requiredRow = await webtable.allCoursesRows.filter({hasText:'35'});
        
        // Get the text content
        const rowContent = await requiredRow.allTextContents();
        console.log("Row with price 35:", rowContent);
        
        // Assertion to ensure row exists
        await expect(requiredRow.first()).toBeVisible();
    })
})