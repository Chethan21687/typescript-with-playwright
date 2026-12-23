import {test,expect} from '@playwright/test';

test("Verify the webtable using Filter Option",async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/webtable")

const row=await page.locator(".table-wrap tr",{hasText:'Kabir.Khan'
});

const checkbox=row.getByRole('checkbox')
await checkbox.check()
console.log('checked')
await expect(checkbox).toBeChecked()
});