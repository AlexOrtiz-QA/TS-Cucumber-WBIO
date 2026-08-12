import { Given, When, Then } from "@wdio/cucumber-framework";

/**
 * Used selectors
 * Title:
 * CURA Healthcare Service
 * 
 * Make appointment:
 * a[id='btn-make-appointment']
 * 
 * Login page
 * https://katalon-demo-cura.herokuapp.com/profile.php#login
 */


Given(/^the user launches the CURA Web app$/, async function () {
    await browser.url("https://katalon-demo-cura.herokuapp.com/");
    await expect(browser).toHaveTitle("CURA Healthcare Service");
});

When(/^the user clicks on Make Appointment button$/, async function () {
    const makeAppointmentBtn = await $("a[id='btn-make-appointment']");
    await makeAppointmentBtn.click();
}); 

Then(/^the login page should be displayed$/, async function () {
    await expect(browser).toHaveUrl(/.*#login/);
});