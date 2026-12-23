const LoginPage = require ("../support/Pages/dashboardPages");
    // Importing test data 
const loginData = Cypress.expose("loginData");

describe ("login with DDT", () => {

    const loginPage = new LoginPage();

    //execute tests for each data set
    loginData.forEach((data) => {
        it(data["Test Cases"], () => {
            cy.visit('/');
            loginPage.login(data.Username, data.Password);
            //verifying successfull login
        if (data["Expected Result"] === "success") {
            cy.url().should("include", "/dashboard/index");
            cy.get(".oxd-topbar-header-breadcrumb h6")
            .should("contain.text", "Dashboard");
        } 
        else{
            //verifying error message
            loginPage
            .errorMessage().should("be.visible")
            .and("contain.text", data["Expected Result"]);
        }
        });
        
    }); 

});