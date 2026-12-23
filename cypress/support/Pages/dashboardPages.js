class DashboardPage {
    //locator methods
    dashboardheader () {
        //it will show the orange bar with title 'dashboard'
        return cy.get ('.oxd-topbar-header-breadcrumb h6');
    }
    
    //locator methods or getter methods 
    sidebarMenu () {
        return cy.get('.oxd-sidepanel');
    }

    //locator methods or getter methods
    //it will return all the module names in sidebar (dashboard, PIM )
    menuItems(){
        return cy.get('.oxd-main-menu-item--name');
    }

    //locator methods or getter methods 
    //It will get and returns all the titles of the cards in dashboard (such as My actions, times at work)
    cardTitles(){
        return cy.get ('.orangehrm-dashboard-widget-name');
    }

    //locator methods 
    userDropdownMenu() {
        //shows the users name with profile images at top right
        return cy.get('.oxd-userdropdown-name');
    }

    //find the names in side bar items
    menuItems(name){
        return cy.contains("oxd-main-menu-item", name);
    }

    //find and click any module of your choice
    clickModule(name){
        this.menuItems(name).click();
    }

    //reusable methods to confirm logins redirects here 
    assertloaded(){
        cy.url().should("include", "/dashboard/index");
        this.dashboardheader().should("be.visible");
        this.sidebarMenu().should("be.visible");
    }

    //to make sure side bar has expected modules
    assertMenuItems(names){
        names.forEach((name) => {
            this.menuItems().should("contain.text", name);
        });
    };

    //to make sure dashboard has expected cards
    assertCards(titles){
        titles.forEach((title) => {
            this.cardTitles().should("contain.text", title);
        });
    };

    logout() {
        this.userDropdownMenu().click();
        cy.contains("oxd-userdropdown-link").click();
    }
    
}
module.exports = DashboardPage;