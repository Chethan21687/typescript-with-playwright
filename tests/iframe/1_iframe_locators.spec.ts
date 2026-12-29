import {test,expect,FrameLocator,Locator} from '@playwright/test';

 test('Test the Iframe locator using the Typescript',async({page})=>{
 await page.goto('https://jqueryui.com')

 const Dialog=await page.getByRole('link',{name:'Dialog'});
 await Dialog.click()
 await expect(page).toHaveURL('https://jqueryui.com/dialog/')
 await expect(page).toHaveTitle('Dialog | jQuery UI')

 const Dialog_Frame:FrameLocator=await page.frameLocator('.demo-frame');
 await Dialog_Frame.getByRole('button',{name:'Close'}).click();
 console.log('Closed')
 await expect(Dialog_Frame.locator('.ui-dialog-title')).not.toBeVisible();

});