import {test,expect} from '@playwright/test';

test("Verify the Webtable contents",async({page})=>{
await page.goto('https://app.thetestingacademy.com/playwright/webtable')

const firstoption="//table[@aria-label='Employee Management System table']/tbody/tr["
const secondoption="]/td["
const thirdoption="]"

const rows=await page.locator("//table[@aria-label='Employee Management System table']/tbody/tr").count()
const columns=await page.locator("//table[@aria-label='Employee Management System table']/tbody/tr[2]/td").count()


for (let i=2;i<=rows;i++){
    for (let j=1;j<=columns;j++){
        const dynamicpath = `${firstoption}${i}${secondoption}${j}${thirdoption}`;
        const data= await page.locator(dynamicpath).innerText()


        if(data.includes('Kabir.Khan')){
            const checkbox=`${dynamicpath}/preceding-sibling::td[1]`;
            const checkboxelement=await page.locator(checkbox).click()
            console.log("Kabir.Khan is checked")
        }


        }
}


});