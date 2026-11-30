import {chromium,Browser,BrowserContext,Page} from "playwright";

async function library(){

    let browser:Browser=await chromium.launch({headless:false})
    let context:BrowserContext=await browser.newContext()
    let newpage:Page=await context.newPage()
    await newpage.goto('https://demoqa.com/')
    console.log("Title",await newpage.title())

    await newpage.close()
    await context.close()
    await browser.close()

}

library();