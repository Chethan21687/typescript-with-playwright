import {test,expect,type Locator} from '@playwright/test';

test('Verify the xpath for the Cura website',async ({page})=>{

    test.use

    await page.goto('https://katalon-demo-cura.herokuapp.com/',{
          referer:"https://www.google.com",
          waitUntil:'load',
    });
    
        const click_button=page.locator("//a[@id='btn-make-appointment']")
        await click_button.click();

        await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/profile.php#login')

        const username=page.locator("//input[@id='txt-username']")
        await username.fill('John Doe');

        const password=page.locator("//input[@id='txt-password']")
        await password.fill('ThisIsNotAPassword');

        const click_login=page.locator("//button[@id='btn-login']")
        await click_login.click();

        await page.waitForTimeout(3000);

        const makeAppointmentHeader: Locator= page.locator('h2')
        await expect(makeAppointmentHeader).toHaveText('Make Appointment');

});