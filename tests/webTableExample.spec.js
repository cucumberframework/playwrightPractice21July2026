const{test,expect}=require('@playwright/test');
const{webTablepage}=require('../pageObject/webTablepage');
test.describe("Webtable Eg",()=>{

    test('Webtable complete flow',async({page})=>{
        let webtable= new webTablepage(page);
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        await page.waitForTimeout(3000);
        await expect(webtable.webtableCourses).toBeVisible();
        
        //console.log(webtable.allCoursesRows.size());
        
        //printing the content of the first row 
        let allRowsElement =webtable.allCoursesRows;
       // console.log(await webtable.allCoursesRows.nth(0).allTextContents());

        //print complete detail of the row whihc has price 30 
        //console.log(await webtable.allCoursesRows.allTextContents());
        let requiredRow= await webtable.allCoursesRows.filter({hasText:'35'});
        console.log(await requiredRow.allTextContents());


    })
})