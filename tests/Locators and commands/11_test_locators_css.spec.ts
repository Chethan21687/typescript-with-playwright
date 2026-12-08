import {test,expect} from '@playwright/test';

test ('Verify the login functionality using CSS locators',async ({page})=>{

        await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter',{
        referer:'https://www.google.com',
        waitUntil:'load',
    });

        const emailid=page.locator('#email')
        await emailid.fill('anbc@test.com');

        const password=page.locator("#password")
        await password.fill('abc123');

        await page.locator('.login-btn').click();

        await expect(page).toHaveURL(/email=anbc%40test\.com/);
        await expect(page).toHaveURL(/#login-success$/);
});