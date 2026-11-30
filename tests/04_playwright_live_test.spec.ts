import {test,expect} from '@playwright/test';

test("Verify the testing works", async({page})=>{
    await page.goto('https://demoqa.com/elements');
});

