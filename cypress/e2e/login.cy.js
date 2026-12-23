describe('Login Credentials', () => {
  beforeEach (() => {
    cy.visit("/");
  });

it("log in with the successfull valid user", () =>{
  cy.get('[data-test="username"]').type("standard_user");
  //cy.get('[class=input_error form_input').should('be.visible');
  cy.get('[data-test="password"]').type("secret_sauce");
  cy.get('[data-test="login-button"]').click();
  cy.url().should("include", "/inventory.html");
  cy.get(".inventory_list").should("be.visible");
});

/*it("log in with the successfull valid user", () =>{
  //id + class are combined where both id and class should match
  cy.get('#user-name.input_error.form_input error').type("standard_user");

 //Using OR selector using comma where either id or data test should match
  cy.get('#user-name, [data-test = "username"]').type("standard_user");
  //using only class selector where both username and password should share same class selector
  cy.get('.input_error.form_input error').should("have.length", 7);

    //using only class selector where both username and password should share same class selector
  cy.get('#password.input_error.form_input error').type("secret_sauce");
    //using OR selector combining ID + class  with data-set attribute on the login button
  //cy.get('#login-button.submit-button,[data-test="login-button"]').click();
  //using xpath
  cy.get('//*[@id="login-button"] | //*[@data-test="login-button"]').click();

  cy.url().should("include", "/inventory.html");

  cy.get(".inventory_list").should("be.visible");
});*/

it("blocked or locked out users should not be allowed to login",() => {
  cy.get('[data-test="username"]').type("locked_out_user");
  cy.get('[data-test="password"]').type("secret_sauce");
  cy.get('[data-test="login-button"]').click();
  cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  cy.get('[data-test="error"]').should("be.visible")
  .and('contain.text', "Sorry, this user has been locked out");

});

it("shows an error for incorrect password with a valid username", () => {
  cy.get('[data-test="username"]').type("standard_user");
  cy.get('[data-test="password"]').type("invalid_password");
  cy.get('[data-test="login-button"]').click();
  //shows an error
  cy.url().should('eq',`${Cypress.config("baseUrl")}/`);
  cy.get('[data-test="error"]').should('be.visible')
    .and('contain.text', "Epic sadface: Username and password do not match any user in this service");
//url shouldnt be redirected
  //cy.url().should("not.include", "/inventory.html");
});

it("shows an error for incorrect password and incorrect username", () => {
  cy.get('[data-test="username"]').type("admin");
  cy.get('[data-test="password"]').type("admin");
  cy.get('[data-test="login-button"]').click();

  //show an error
   cy.url().should('eq', `${Cypress.config("baseUrl")}/`);
  cy.get('[data-test="error"]').should('be.visible')
  .and('contain.text', "Epic sadface: Username and password do not match any user in this service");
});
});