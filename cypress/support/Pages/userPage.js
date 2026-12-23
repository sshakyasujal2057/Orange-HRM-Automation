const { use } = require("chai");

//User Management - Users
class UserPage{
    //locator 
    heading() {
        return cy.contains("h5", "System Users");
    }
    UsernameInput() {
        //find the field to write the username
        return cy.contains("label", "Username").parent().next().find("input");
    }
    
    searchButton(){
        return cy.contains("button", "Search");
    }

    addButton(){
        return cy.contains("button", "Add");
    }

    resetButton(){
        return cy.contains("button", "Reset");
    }
    tableBodyRows(){
        return cy.contains(".oxd-table-body.oxd-table-card");
    }

    rowwithUsername(username){
        return cy.contains("oxd-table-card", username);
    }

    //using assertions to make sure the users page is displayed
    assertloaded(){
        cy.url({timeout : 10000}).should("include", "/admin/viewSystemUsers" );
        this.heading().should("be.visible");
        this.addButton().should("be.visible");
        this.searchButton().should("be.visible");
        this.resetButton().should("be.visible");
    }
    //action to find the username
    searchUser(username){
        this.UsernameInput().clear().type(username);
        this.searchButton().click();
    }

    resetSystem(){
        this.resetButton().click();
    }
    
    clickAddButton(){
        this.addButton().click();
    }
    
    //delete individual users
    deleteIndividualUser(username){
        this.rowwithUsername(username).find('.bi-trash').click();
        cy.contains("button", "Yes, Delete").click();
    }

    //select users 
    selectUser(username){
        //we have to find the checkbox only of specific username so we use find
        this.rowwithUsername(username).find('.oxd-checkbox-input').click();
    }

    DeleteBulkSelected(){
        cy.contains("button", "Delete Selected").click();
        cy.contains("button", "Yes, Delete").click();
    }

    //verify various actions
    assertDataFound(username){
        this.tableBodyRows().should("have.length", 3);
    }

    assetnoRecordsfound(){
        cy.contains("No Records Found").should("be.visible");
    }
    
    assertUserGone(username){
        cy.contains('.oxd-table-card', username).should("not.exist");
    }

}
module.exports = UserPage;