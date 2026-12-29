import {test,expect} from '@playwright/test';

test ('Verify the different functions for table elements',async({page})=>{
    await page.goto('https://awesomeqa.com/webtable.html');

    const table_data=await page.locator('#customers');

    const rows = await page.locator('//tbody/tr');

    const rows_data=await rows.allInnerTexts();
    console.log(rows_data)

    const first_column = page.locator('#customers tbody tr td:first-child');

    const row_count = await first_column.count();

    console.log(row_count)

    for (let i = 0; i < row_count; i++) {
        console.log(await first_column.nth(i).innerText());
    }




})