class AdminPage{
    //locator or getter method
    //locating the text with that specific name and returns 
    Tabs(name){
        return cy.contains(".oxd-topbar-body-nav-tab-item", name);
    }
    //locator or getter method 
    dropdownnOptions(name){
        return cy.contains(".oxd-topbar-body-nav-tab-link", name);
    }

    //clicking the tabs of your choice
    clickTabs(name){
        this.Tabs(name).click();
    }
    clickdropdown(name){
        this.dropdownnOptions(name).click();
    }

    assertTabs(names){
        names.forEach((name)=> {
            this.Tabs(name).should("be.visible");
        })
    }
    //click a tab and check if the dropdown options are visible 
    assertDropdown(tabnames, options){
        this.clickTabs(tabnames);
        options.forEach((option) => {
            this.dropdownnOptions(option).should("be.visible");
        })
        

    }

}

module.exports = AdminPage;
