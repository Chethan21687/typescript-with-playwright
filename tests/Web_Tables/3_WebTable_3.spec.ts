import {test,expect} from '@playwright/test';

test("Verify the name in the webtable",async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/webtable")

const checkbox=page.locator('//table[@aria-label="Employee Management System table"]/tbody/tr[3]/td[2]/preceding-sibling::td[1]')
await checkbox.click();
await page.waitForTimeout(5000);
console.log('checked')


const checkbox2= page.locator('.table-wrap tr', { hasText: 'Rohan.Mehta' }).locator('td').nth(1);
const nametext=await checkbox2.innerText()
console.log("UserName is",nametext)

});