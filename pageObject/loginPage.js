class loginPage{
    constructor(page){
        this.page=page;
        //this.loginButton=page.locator('a').filter({hastext:'Log in'});
        this.login=this.page.getByRole("button",{name:'Login'});
        this.signUpButton= this.page.getByRole('button',{name:'Signup'});
        this.practiceButton=this.page.getByRole('button',{name:'Practice'});
        this.radioButton=this.page.locator('.radioButton');
        
    }
}
module.exports={loginPage}