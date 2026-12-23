import {test,expect,type Locator} from '@playwright/test';


test("Test the links in the application with allInnerTexts", async ({page})=>{
await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter?email=chethan21687%40gmail.com&password=Starmark%40123&remember=yes#google-login')

const rightlinkpanes:string[]=await page.locator('a.list-group-item').allInnerTexts()
console.log(rightlinkpanes.length)

for(const link of rightlinkpanes){
console.log(link);
}

for (const linktext of rightlinkpanes){

    if (linktext==='Forgotten Password'){
        await page.getByText(linktext).first().click();
    }
}
});

test("Test the links in the application with all option",async({page})=>{
await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter?email=chethan21687%40gmail.com&password=Starmark%40123&remember=yes#google-login')

const footers:Locator[] = await page.locator('footer a').all()
console.log(footers.length)

for (const linkss of footers){
    console.log(linkss)
}

});

test("Test the footer link with filter",async({page})=>{
await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter?email=chethan21687%40gmail.com&password=Starmark%40123&remember=yes#google-login')

const footers = page.locator('a.list-group-item')
const fg=footers.filter({hasText:"Forgotten Password"})
await fg.click()
console.log(await fg.getAttribute("href"))

});

test('Test the filter function for Wishlist link',async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter?email=chethan21687%40gmail.com&password=Starmark%40123&remember=yes#google-login")

const wish=page.locator('a.list-group-item')
const list=wish.filter({hasText:"Wish List"})
await list.click()
console.log(await list.getAttribute("href"))
});