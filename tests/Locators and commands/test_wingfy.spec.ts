import {test,expect} from '@playwright/test';

test('Check the Wingfy login',async({page})=>{

    await page.goto('https://wingify.com/free-trial/')

    await page.locator('#free-trial-step1-email').fill('abc@gmail.com')

    await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').check()
    await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').check()

    await page.locator('.WButton.btn-modal-form-submit').first().click()

    const validationMessage = page.locator('#free-trial-step1-email + .invalid-reason')
    await expect(validationMessage).toBeVisible()

    const innerText = (await validationMessage.innerText()).trim()
    expect(innerText).
    toBe("gmail.com doesn't look like a business domain.Please use your business email.")
});