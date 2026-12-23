const LoginPage = require("../support/Pages/loginPage");
const DashboardPage = require("../support/Pages/dashboardPages");
describe('Login Credentials', () => {
  const loginPage = new LoginPage()
  const dashboardPage = new DashboardPage()
  beforeEach (() => {
    cy.visit("/");
  });

it("log in with the successfull valid user", () =>{
  loginPage.enterUsername("Admin");
  loginPage.usernameInput().should("be.visible");
  loginPage.enterPassword("admin123");
  loginPage.submit();
  dashboardPage.assertloaded();
  dashboardPage.assertMenuItems(["Admin", "PIM", "Leave", "Time", "Recruitment", "My Info", "Performance", "Dashboard", "Directory", "Maintenance", "Claim", "Buzz"]);
  dashboardPage.assertCards(["Time at Work", "My Actions", "Quick Launch", "Buzz Latest Posts", "Employees on Leave Today", "Employee Distribution by Sub Unit"]);
});

it("shows an error for incorrect password with a valid username", () => {
  loginPage.login("Admin", "Admin@123");
  //fixed pause the test at 3 seconds
  cy.wait(3000);
  //waits upto 5 seconds 
 cy.url({timeout : 5000}).should("include", "/auth/login");
 loginPage 
 .errorMessage().should("be.visible")
 .and("contain.text", "Invalid credentials");
});

it("shows an error for incorrect password and incorrect username", () => {
  loginPage.login("Sujal", "Sujal@123");
  cy.url().should("include", "/auth/login");
  loginPage
  .errorMessage().should("be.visible")
  .and("contain.text", "Invalid credentials");
});

it("shows an error for empty field", () => {
  loginPage.submit();
  cy.url().should("include", "/auth/login");
  loginPage
  .requiredMessages().should("have.length", 2)
  .and("contain.text", "Required");
});



});