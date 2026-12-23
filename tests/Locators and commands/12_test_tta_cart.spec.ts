import {test,expect} from '@playwright/test';

test("Verify the Invalid login",async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/',{
    referer:'https://www.google.com',
    waitUntil:'load',
    });

    await page.getByRole('textbox',{name:'Username'}).fill('locked_out_user');
    await page.getByRole('textbox',{name:'Password'}).fill('tta_secret');
    await page.getByRole('button',{name:'Login'}).click();

    let error_msg = await page.getByRole('alert').textContent();
    console.log(error_msg);

    expect(error_msg).toEqual('Epic sadface: Sorry, this user has been locked out.');
});
