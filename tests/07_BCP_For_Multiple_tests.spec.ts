import {test,expect} from '@playwright/test';

test('check the login credentials using browser',async({browser})=>{

    const context =await browser.newContext({
        viewport:{width:1920, height:1080},
        locale:'fr-FR',
        timezoneId:'Europe/Paris',
        geolocation:{latitude:48.856,longitude:32.7654},
        permissions:['geolocation'],
    });

    const newPage=await context.newPage();
        await newPage.goto('https://app.thetestingacademy.com/login');
        await context.close()

});
    test('check the login credentials using iphone',async({browser})=>{

    const iPhone ={
        viewport:{width:375, height:667},
        locale:'Mozilla/5.0(iPhone;CPU iPhone OS_14_0)',
        deviceScaleFactor:2,
        isMobile:true,
        hasTouch:true
    };
    const context=await browser.newContext(iPhone);
    const newPage=await context.newPage();
        await newPage.goto('https://app.thetestingacademy.com/login');
        await context.close()

    });

