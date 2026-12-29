import {test,expect} from '@playwright/test';

test('Check the WebTable using Target QA Website',async({page})=>{
await page.goto('https://targetqa.com/automation-practice-form?utm_source=chatgpt.com')

const table_name=await page.locator('#practice-table-card').innerText()
console.log(table_name)

const heading_rows= page.locator('table thead tr th')
const rows_names=await heading_rows.allInnerTexts()
console.log(rows_names)

const scenarios= page.locator('tbody tr').filter({hasText:'Selenium'});
await expect(scenarios).not.toHaveCount(0);
const scenarios_count= await scenarios.count();
for (let i=0;i<scenarios_count;i++){
    const rows=scenarios.nth(i)
    const scenario_third_row=await rows.locator("td").nth(2).innerText();
    const scenario_fourth_column=await rows.locator("td").nth(3).innerText();
    const scenario_five_column=await rows.locator("td").nth(4).innerText();
    await expect(rows.locator('td').nth(2)).toHaveText('Selenium');
    console.log(scenario_third_row,scenario_fourth_column,scenario_five_column);
}
});

test("Test pagination in the WebTable",async({page})=>{
await page.goto('https://targetqa.com/automation-practice-form?utm_source=chatgpt.com')

const pagination_buttons= page.locator('button[data-testid^="table-page-"]');
await expect(pagination_buttons).not.toHaveCount(0);
await expect(pagination_buttons).toHaveText(['1','2','3']);
const button_count=await pagination_buttons.count();
for(let i=0;i<button_count;i++){
const pageNo=i+1;
await page.getByTestId(`table-page-${pageNo}`).click();
await expect(page.getByTestId(`table-page-${pageNo}`)).toHaveClass(/bg-ink/);
const row_details=await page.locator('tbody tr').allInnerTexts();
console.log(pageNo,row_details)

}

});