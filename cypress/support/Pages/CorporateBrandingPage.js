class CorporateBranding{
    //locator 
    heading(){
        return cy.contains("h6", "Corporate Branding");
    }
    //selecting colors through its label for color boxes (Primary color, secondary color)
     primarycolorSwatch(){
        return cy.contains("label", "Primary Color").closest(".oxd-input-group").find(".oxd-color-input-preview");
    }
    primaryFontColorSwatch(){
        return cy.contains("label", "Primary Font Color").closest(".oxd-input-group").find(".oxd-color-input-preview");
    }
    secondaryColorSwatch(){
        return cy.contains("label", "Secondary Color").closest(".oxd-input-group").find(".oxd-color-input-preview");
    }
    secondaryFontColorSwatch(){
        return cy.contains("label", "Secondary Font Color").closest(".oxd-input-group").find(".oxd-color-input-preview");
    }
    primaryGradient1Swatch(){
        return cy.contains("label", "Primary Gradient Color 1").closest(".oxd-input-group").find(".oxd-color-input-preview");
    }
    primaryGradientColor2Swatch(){
        return cy.contains("label", "Primary Gradient Color 2").closest(".oxd-input-group").find(".oxd-color-input-preview");
    }

    // picking the hex code of the colors after opening swatch
    pickerHexInput(){
        return cy.get("input.oxd-input:visible").last();
    }
      //the whole upload boxes, used to read the file name shown after choosing a file
    clientLogoBox() {
        return cy.contains("label", "Client Logo").closest(".oxd-input-group");
    }

    clientBannerBox() {
        return cy.contains("label", "Client Banner").closest(".oxd-input-group");
    }

    loginBannerBox() {
        return cy.contains("label", "Login Banner").closest(".oxd-input-group");
    }

    //client logo  
    clientLogoInput(){
        return cy.contains("label", "Client Logo").parent().next().find('[type="file"]'); //no file selected
    }
    clientBannerInput() {
        return cy.contains("label", "Client Banner").parent().next().find('input[type="file"]');//no file selected
    }

    loginBannerInput() {
        return cy.contains("label", "Login Banner").parent().next().find('input[type="file"]');//no file selected
    }

    socialMediaToggle() {
        return cy.contains("p", "Social Media Images").parent().find(".oxd-switch-input");
    }

    publishButton() {
        return cy.contains("button", "Publish");
    }

    previewButton() {
        return cy.contains("button", "Preview");
    }

    resetButton() {
        return cy.contains("button", "Reset to Default");
    }

    SuccessMessage() {
        return cy.get(".oxd-toast");
    }

    //logo of brand in sidebar
    headerLogo(){
        return cy.get('.oxd-brand-banner');
    }

    //login banner image
    loginBannerImage(){
        return cy.get('.orangehrm-login-branding');
    }

    //verifying the Corporate Branding Page is displayed
    assertLoaded(){
        cy.url({timeout : 10000}).should("include", "/admin/addTheme");
        this.publishButton().should("be.visible");
        this.previewButton().should("be.visible");
        this.resetButton().should("be.visible");
    }
    //assert pick color from hex : click colors, type the hex color in picker, then click heading to clear
    pickColor(swatch, hex) {
        swatch.click();
        this.pickerHexInput().clear().type(hex);
        this.heading().click();
    }

    setPrimaryColor(hex){
        this.pickColor(this.primarycolorSwatch(), hex); //which swatch and choose what hex
    }
    setPrimaryFontColor(hex){
        this.pickColor(this.primaryFontColorSwatch(),hex);
    }
    SetSecondaryColor(hex){
        this.pickColor(this.secondaryColorSwatch(), hex);
    }
    setSecondaryFontColor(hex){
        this.pickColor(this.secondaryFontColorSwatch(), hex);
    }
    setPrimaryGradientColor1(hex) {
        this.pickColor(this.primaryGradientColor1Swatch(), hex);
    }

    setPrimaryGradientColor2(hex) {
        this.pickColor(this.primaryGradientColor2Swatch(), hex);
    }
    //action methods : choose a file from fixtures to upload 
       uploadClientLogo(filename) {
        //force is used to because of input file is hidden 
        this.clientLogoInput().selectFile(`cypress/fixtures/${filename}`, { force: true }); 
    }
    uploadClientBanner(filename){
        this.clientBannerInput().selectFile(`cypress/fixtures/${filename}`, {force : true});
    }
    uploadLoginBanner(fileName) {
        this.loginBannerInput().selectFile(`cypress/fixtures/${fileName}`, { force: true });
    }
    toggleSocialMedia(){
        this.socialMediaToggle().click();
    }
    preview(){
        this.previewButton().click();
    }
    reset(){
        this.resetButton().click();
    }
    publish(){
        this.publishButton().click();
    }
    //verify different methods
    assertSuccessToast(message){
        this.SuccessMessage().should("be.visible").and("contain.text", message);
    }    
    //verify filename is shown in the upload box after choosing a title
    assertClientLogoUpload(filename){
        this.clientLogoBox().should("contain.text", filename);
    }
    assertClientBannerUpload(filename){
        this.clientBannerBox().should("contain.text",filename);
    }
    assertLoginBannerUpload(filename){
        this.loginBannerBox().should("contain.text", filename);
    }
    //verify image is uploaded
    assertImageUploadedVisible(image){
        image.should("be.visible")
    };
}
module.exports = CorporateBranding;
