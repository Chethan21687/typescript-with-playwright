import {test,expect} from '@playwright/test';

test("Test the login for Demostack", async({page})=>{
    await page.goto('https://bstackdemo.com/signin')

    const username=page.locator('.css-1wy0on6').nth(0)
    await username.click()
    await page.getByText(process.env.BS_USERNAME!,{exact:true}).click()
    /*await page.waitForTimeout(3000)*/

    const password=page.locator('.css-1wy0on6').nth(1)
    await password.click()
    await page.getByText(process.env.BS_PASSWORD!,{exact:true}).click()
    /*await page.waitForTimeout(3000)*/

    const click_button=page.locator('#login-btn')
    await click_button.click()

    await expect(page).toHaveURL('https://bstackdemo.com/?signin=true')

});
test("Test add to cart functionality",async({page})=>{
    await page.goto('https://bstackdemo.com/signin')

    const username=page.locator('.css-1wy0on6').nth(0)
    await username.click()
    await page.getByText(process.env.BS_USERNAME!,{exact:true}).click()

    const password=page.locator('.css-1wy0on6').nth(1)
    await password.click()
    await page.getByText(process.env.BS_PASSWORD!,{exact:true}).click()

    const click_button=page.locator('#login-btn')
    await click_button.click()

    await expect(page).toHaveURL('https://bstackdemo.com/?signin=true')

    const add_to_cart=page.locator('.shelf-item__buy-btn').nth(0)
    await add_to_cart.click()
    await expect(page.getByText('Checkout')).toBeVisible();
    await page.getByText('Checkout').click()
    await expect(page).toHaveURL('https://bstackdemo.com/checkout')

});

test('Test to checkout the product added to the cart',async({page})=>{
    await page.goto('https://bstackdemo.com/signin')

    const username=page.locator('.css-1wy0on6').nth(0)
    await username.click()
    await page.getByText(process.env.BS_USERNAME!,{exact:true}).click()

    const password=page.locator('.css-1wy0on6').nth(1)
    await password.click()
    await page.getByText(process.env.BS_PASSWORD!,{exact:true}).click()

    const click_button=page.locator('#login-btn')
    await click_button.click()

    await expect(page).toHaveURL('https://bstackdemo.com/?signin=true')

    const add_to_cart=page.locator('.shelf-item__buy-btn').nth(0)
    await add_to_cart.click()
    await expect(page.getByText('Checkout')).toBeVisible()
    const click_checkout=page.getByText('Checkout')
    await click_checkout.click()
    await expect(page).toHaveURL('https://bstackdemo.com/checkout')
    const firstname=page.locator('#firstNameInput')
    await firstname.fill('Andrew')
    const secondname=page.locator('#lastNameInput')
    await secondname.fill('Smith')
    const address=page.locator('#addressLine1Input')
    await address.fill('45 Silverstreet')
    const province=page.locator('#provinceInput')
    await province.fill('Wellington')
    const pincode=page.locator('#postCodeInput')
    await pincode.fill('6011')
    const submit=page.locator('#checkout-shipping-continue')
    await submit.click()
    await expect(page.getByText('Your Order has been successfully placed.')).toBeVisible()
});





