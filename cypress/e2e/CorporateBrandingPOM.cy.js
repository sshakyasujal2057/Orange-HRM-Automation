const LoginPage = require("../support/Pages/loginPage");
const DashboardPage = require("../support/Pages/dashboardPages");
const AdminPage = require("../support/Pages/adminPages");
const CorporateBrandingPage = require("../support/Pages/CorporateBrandingPage");

describe("Corporate Branding functionality", () => {
    const loginPage = new LoginPage();
    const dashboardPage = new DashboardPage();
    const adminPage = new AdminPage();
    const corporatebrandingPage = new CorporateBrandingPage();

    beforeEach(()=>{
        cy.viewport(1920, 1080);
        loginPage.visit('/');
        loginPage.login("Admin", "admin123");
        dashboardPage.assertLoaded();
        dashboardPage.goToAdmin("Admin");
        adminPage.clickTabs("Corporate Branding");
        corporatebrandingPage.assertLoaded();
    });

    it("Color selection functionalities", () => {
        corporatebrandingPage.setPrimaryColor("#123456");
        corporatebrandingPage.SetSecondaryColor("#654321");
        corporatebrandingPage.publish();
        corporatebrandingPage.assertSuccessToast("Successfully");
        //after reloading, the circles should show the chosen colors
        cy.reload();
        corporatebrandingPage.primarycolorSwatch().should("have.css", "background-color", "rgb(18, 52, 86)");
        corporatebrandingPage.secondaryColorSwatch().should("have.css", "background-color","rgb(101, 67, 33)");
    });

    it("client logo functionalities", () => {
        corporatebrandingPage.uploadClientLogo("ClientLogo.png");
        corporatebrandingPage.assertClientLogoUpload("ClientLogo.png");
        corporatebrandingPage.publish();
        corporatebrandingPage.assertSuccessToast("Successfully");
        cy.reload();
        corporatebrandingPage.assertImageUploadedVisible(corporatebrandingPage.headerLogo());
    });

    it("client Banner functionalities", () => {
        corporatebrandingPage.uploadClientBanner("ClientBanner.png");
        corporatebrandingPage.assertClientBannerUpload("ClientBanner.png");
        corporatebrandingPage.publish();
        corporatebrandingPage.assertSuccessToast("Successfully");
    });

    it("Login Banner functionalities", () => {
        corporatebrandingPage.uploadLoginBanner("LoginBanner.png");
        corporatebrandingPage.assertLoginBannerUpload("LoginBanner.png");
        corporatebrandingPage.publish();
        corporatebrandingPage.assertSuccessToast("Successfully");
        //log out by clearing the session, then looking at login page
        cy.clearCookies();
        loginPage.visit();
        corporatebrandingPage.assertImageUploadedVisible(corporatebrandingPage.loginBannerImage());
    });

    it("toggle Functionalities", () => {
        //.oxd-switch-in
        corporatebrandingPage.socialMediaToggle().then(($toggle)=> {
            const wasOn=$toggle.hasClass('oxd-switch-input--active');
            corporatebrandingPage.toggleSocialMedia();
            if (wasOn){
                //it was on, now should be off
                corporatebrandingPage.socialMediaToggle()
                .should("not.have.class", "oxd-switch-input--active");
            }
            else{
                //was OFF, so it should be ON now
                corporatebrandingPage.socialMediaToggle()
                .should("have.class", "oxd-switch-input--active");
            }
        });
    });
    it("Preview functionalities", () => {
        corporatebrandingPage.setPrimaryColor("#123456");
        corporatebrandingPage.preview();
        //preview shouldnt leave page or show error
        cy.url({timout : 10000}).should("include", "/admin/addTheme");
        corporatebrandingPage.publishButton().should("be.visible");
    });

    it("Reset Functionalities", ()=> {
        corporatebrandingPage.primarycolorSwatch().invoke("css", "background-color").then((original) => {
            corporatebrandingPage.setPrimaryColor("#123456");
            corporatebrandingPage.reset();
            corporatebrandingPage.primarycolorSwatch().should("have.css", "background-color", original );
        });
    });

});