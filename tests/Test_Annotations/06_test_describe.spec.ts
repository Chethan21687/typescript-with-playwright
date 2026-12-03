import {test,expect} from '@playwright/test';

test.describe('Execute the login testcases',async()=>{

    test('execute login credentials',async({page})=>{
        await page.goto('https://app.thetestingacademy.com/login')
    });

    test('execute login invalid credentials',async({page})=>{
        await page.goto('https://app.thetestingacademy.com/login')
    });

    test.fixme('fix the testscript',async({page})=>{
        //fix it later
    });

    test.skip('checkout for Paypal',async({page})=>{
        //Intentionally skips the test
    });

});
