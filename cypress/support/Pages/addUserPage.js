class AddUser{
    //locator of header which is Admin in adduser
    AddHeader(){
        return cy.contains('orangehrm-main-title', "Add User");
    }

    EditHeader(){
        return cy.contains('orangehrm-main-title', "Edit Title");
    }

    userRoleDropdown(){
        return cy.contains("label", "User Role").parent().next().find(".oxd-select-text");
    }

    StatusDropdown(){
        return cy.contains("label", "Status").parent().next().find(".oxd-select-text");
    }

    EmployeeNameInput(){
        return cy.get('input[placeholder="Type for hints..."]');
    }

    userNameInput(){
        //it doesnt have unique class, id or placeholders
        return cy.contains("label", "Username").parent().next().find("input");
    }

    passwordInput(){
        return cy.contains("label", "Password").parent().next().find("input");
    }

    confirmPasswordInput (){
        return cy.contains("label", "Confirm Password").parent().next().find("input");
    }

    saveButton(){
        return cy.get('button[type="submit"]');
    }

    successMessage(){
        return cy.get(".oxd-toast");
    }

    //verify the add user form is appeared or loaded
    assertAddLoaded(){
        cy.url({timeout : 10000}).should("include", "/admin/saveSystemUser");
        this.AddHeader().should("be.visible");
    }

    //verify the edit user form or page is appeared or loaded
    assertEditLoaded(){
        cy.url({timeout : 10000}).should("be.visible", "/admin/saveSystemUser");
        this.EditHeader().should("be.visible");
    }

    //action methods : for role
    selectuserRole(role){
        this.userRoleDropdown().click();
        cy.contains('.oxd-select-option', role).click();
    }

    //action methods : for status
    selectUserStatus(status){
        this.StatusDropdown().click();
        cy.contains('.oxd-select-option', status).click();
    }

    //action methods: type employee name and wait for suggesstions if there are employees 
    Selectmployee(){
        this.EmployeeNameInput().type("a");
        cy.get('.oxd-autocomplete-option', {timeout : 15000})
        .should("not.contain", "Searching")
        .and("not.contain", "No Records")
        .first()
        .click();
    }

    //entering username 
    enterUsername(username){
        this.userNameInput().type(username);
    }

    //entering the password

    enterPassword(Password){
        this.passwordInput().type(Password);
    }

    save(){
        this.saveButton().click();
    }

    //reusable methods
    addUser(role, employee, status, username, password){
        this.selectuserRole(role);
        this.Selectmployee(employee);
        this.selectUserStatus(status);
        this.enterUsername(username);
        this.enterPassword(password);
        this.confirmPasswordInput().type(password);
        this.save();
    }

    //verify user added is saved
    assertSaved(){
        this.successMessage().should("be.visible").and("contain.text", "Successfully Saved");
    }
}
module.exports = AddUser;