const { defineConfig } = require("cypress");
const XlSX = require ("xlsx");

module.exports = defineConfig({
  e2e: {
     baseUrl : "https://opensource-demo.orangehrmlive.com",
       defaultCommandTimeout: 15000,
         defaultCommandTimeout: 15000,
    setupNodeEvents(on, config) {
      //read excel file and make it available as Cypres.env ("Credentials")
      const workbook = XlSX.readFile("cypress/fixtures/credentials.xlsx");
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      config.expose.credentials = XlSX.utils.sheet_to_json (sheet, {defval: "" });
      console.log(config.expose.credentials);
      return config;
    },
  },
});
