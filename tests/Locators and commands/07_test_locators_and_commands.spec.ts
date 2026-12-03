import {test,expect} from '@playwright/test';

test('check the locators',async({page})=>{

    await page.goto('https://app.thetestingacademy.com/login',
    {
        timeout:4500,
        waitUntil:'domcontentloaded',
        referer: 'https://google.com'

        }
    )


});