import {test,expect} from '@playwright/test';

test('Verify the path of the webtable',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com')

const first_row = await page.locator("//table[@id='taskTable']/tbody/tr/td[1]").first().innerText();
await page.waitForTimeout(5000);
console.log(first_row);

const filter_row=page.locator("//table[@id='taskTable']/tbody/tr/td[1]",{hasText:"Internet Explorer"});
console.log(await filter_row.innerText());
await page.waitForTimeout(5000);
await expect(filter_row).toHaveText('Internet Explorer');

});
