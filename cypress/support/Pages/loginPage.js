class LoginPage {
    visit () { //making visit method
    cy.visit ("/");
    }
    //locator methods or getter methods 
    //used to make sure username field is visible
    usernameInput() {
        return cy.get('[name="username"]', {timeout: 20000});
    }
    //locator methods 
    //make sure that password field is visible 
    passwordInput(){
        return cy.get('[name="password"]');
    }
    //locator methods
    //make sure login button is visible
    loginButton(){
        return cy.get('[type="submit"]');
    }
    //locator methods 
    errorMessage () {
        return cy.get(".oxd-alert.oxd-alert--error");
    }
    //locator method: the red "Required" text under empty fields
    requiredMessages() {
    return cy.get(".oxd-input-field-error-message");
}

    //action methods or setter methods
    enterUsername(username){
    //this.usernameInput is used to find the username box where it basically says 
    // & "use my own usernameInput methood defined above"
        this.usernameInput().type(username);
    }
    //action methods or setter methods 
    enterPassword(password){
        this.passwordInput().type(password);
    }

    //action methods 
    submit(){
        this.loginButton().click();
    }

    //reusable methods contains all three methods used for login with username and password
    login(username, password){
        this.enterUsername(username);
        this.enterPassword(password);
        this.submit();
    }
}
module.exports = LoginPage;
