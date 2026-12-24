const LoginPage = require("../support/Pages/loginPage");
const DashboardPage = require("../support/Pages/dashboardPages");
const UserPage = require("../support/Pages/userPages");
const AdminPage = require("../support/Pages/adminPages");
const AddUserPage = require("../support/Pages/addUserPage");

describe("Admin User Management - Users", () => {
    const loginPage = new LoginPage();
    const dashboardPage = new DashboardPage();
    const userPage = new UserPage();
    const adminPage = new AdminPage();
    const adduserPage = new AddUserPage();

// creating a user now so that tests that needs a user dont need to repeat the steps
const createUser = (name) => {
    userPage.clickAddButton();
    //keeping only name unique rest all same in terms of role, status, employeename , password
    adduserPage.addUser("ESS", "John Doe", "Enabled", name, "Test@12345");
    adduserPage.assertSaved(); //checking if it sucessfully saved
    cy.url({timeout : 50000}).should("include", "/admin/viewSystemUsers");
    userPage.assertLoaded()
}

const openOption = (tab, option, url) => {
    adminPage.assertDropdown(tab, [option]);
    adminPage.clickdropdown(option);
    cy.url({timeout : 10000}).should("include", url);
}

beforeEach(() => {
    cy.viewport(1920, 1080);
    loginPage.visit("/");
    loginPage.login("Admin", "admin123");
    dashboardPage.goToAdmin("Admin");
    adminPage.clickTabs("User Management");
    adminPage.clickdropdown("Users");
    userPage.assertLoaded();
});

it('Admin Module with tab navigations where all should be clickable', () => {
    adminPage.assertTabs(["User Management", "Job", "Organization", "Qualification", "Configuration", "Nationalities"])
    //User Management tab
    openOption("User Management", "Users", "/admin/viewSystemUsers");
    //Job Tabs
    openOption("Job", "Job Titles", "/admin/viewJobTitleList");
    openOption("Job", "Pay Grades", "/admin/viewPayGrades");
    openOption("Job", "Employment Status", "/admin/employmentStatus");
    openOption("Job", "Job Categories", "/admin/jobCategory");
    openOption("Job", "Work Shifts", "/admin/workShift");

    //organization tab
    openOption("Organization", "General Information", "/admin/viewOrganizationGeneralInformation");
    openOption("Organization", "Locations", "/admin/viewLocations");
    openOption("Organization", "Structure", "/admin/viewCompanyStructure");

    //Qualification tab
    openOption("Qualification", "Skills", "/admin/viewSkills");
    openOption("Qualification", "Education", "/admin/viewEducation");
    openOption("Qualification", "Licenses", "/admin/viewLicenses");
    openOption("Qualification", "Languages", "/admin/viewLanguages");
    openOption("Qualification", "Memberships", "/admin/membership");
    
    //configuration tab
    openOption("Configuration", "Email Configuration", "/admin/listMailConfiguration");
    openOption("Configuration", "Email Subscriptions", "/admin/viewEmailNotification");  
    openOption("Configuration", "Localization", "/admin/localization");
    openOption("Configuration", "Language Packages", "/admin/languagePackage");
    openOption("Configuration", "Modules", "/admin/viewModules");
    openOption("Configuration", "Social Media Authentication", "/admin/openIdProvider");
    openOption("Configuration", "Register OAuth Client", "/admin/registerOAuthClient");
    openOption("Configuration", "LDAP Configuration", "/admin/ldapConfiguration");
    openOption("Configuration", "Workspace Notification Configuration", "/admin/workspaceNotificationConfiguration");

    //tab without dropdown
    adminPage.clickTabs("Nationalities");
    cy.url({timeout : 10000}).should("include", "/admin/nationality");

    adminPage.clickTabs("Corporate Branding");
    cy.url().should("include", "/admin/addTheme");
});

it('Search feature for valid users', () => {
    userPage.searchUser("Admin");
    userPage.assertDataFound("Admin");
});

it('Search feature for invalid users', () => {
    userPage.searchUser("Ramu");
    userPage.assetnoRecordsfound();
});

it('Reset functionality', () => {
    userPage.searchUser("Admin");
    userPage.resetSystem();
    userPage.UsernameInput().should("have.value", "");
});

if('Add functionality', () => {
    const name = `new${Date.now()}`;
    createUser(name);
    userPage.searchUser(name);
    userPage.assertDataFound(name);
});

it('delete individual records', () => {
   const name = `del${Date.now()}`;
    createUser(name);
    userPage.searchUser(name);
    userPage.deleteIndividualUser(name);
    userPage.assertSuccessMessage("Successfully Deleted");
});

it('delete multiple bulk records', () => {
     const first = `bulkA${Date.now()}`;
    const second = `bulkB${Date.now()}`;
    createUser(first);
    createUser(second);
    userPage.selectUser(first);
    userPage.selectUser(second);
    cy.contains('button', 'Delete Selected').click();
    cy.contains('button', 'Yes, Delete').click();
    userPage.assertSuccessMessage("Successfully Deleted");
});

it('Edit records', () => {
  const name = `edit${Date.now()}`;
    createUser(name);
    userPage.searchUser(name);
    userPage.clickEditButton(name);
    adduserPage.selectUserStatus("Disabled");
    adduserPage.save();
    userPage.assertSuccessMessage("Successfully Updated");
});
})

