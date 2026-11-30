import {chromium,firefox,webkit} from '@playwright/test';

async function multiuserTest(){
let browser = await chromium.launch({headless:false});

//Admin

let admincontext=await browser.newContext()
let adminnewpage=await admincontext.newPage()
await adminnewpage.goto('https://sauce-demo.myshopify.com/')

//viewer
let viewercontext=await browser.newContext()
let viewernewpage=await viewercontext.newPage()
await viewernewpage.goto('https://sauce-demo.myshopify.com/')

await admincontext.close()
await viewercontext.close()
await browser.close()

}

multiuserTest();

/*One browser can host many contexts, each with its own cookies and storage.
Ideal for multi-role scenarios (admin + viewer, buyer + seller, chat between two users) without launching two browsers.
headless: false opens a visible browser window.*/