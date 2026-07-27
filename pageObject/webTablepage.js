class webTablepage{
    constructor(page){

        this.page=page;
        this.webtableCourses=this.page.locator('table[name="courses"] tbody');
        this.allCoursesRows= this.webtableCourses.locator('tr');

    }
}
module.exports={webTablepage};