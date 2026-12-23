const LoginPage = require ("../support/Pages/loginPage");

describe ("Reusable Methods", () => {
    //creating the objects of the class
    const login = new LoginPage ();

    beforeEach(() => {
        login.visit();
        login.login("Admin", "admin123");
    });
});
