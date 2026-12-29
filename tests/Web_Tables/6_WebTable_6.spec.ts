import {test,expect} from '@playwright/test';

test("Verify the webtable to read the column values",async({page})=>{
await page.goto('https://demoqa.com/webtables?utm_source=chatgpt.com')

await expect(page.locator('.text-center')).toHaveText('Web Tables')

const heading_rows= page.locator("table tr th")
const heading_rows_text:string[]=await heading_rows.allInnerTexts()
console.log(heading_rows_text)
await expect(heading_rows_text).toContain('Action')

const rows = page.locator("table tbody tr")
const row_count = await rows.count()

for (let i=0;i<row_count;i++){
    await expect(rows.nth(i).getByTitle('Edit')).toBeVisible()
    await expect(rows.nth(i).getByTitle('Delete')).toBeVisible()
}

});

