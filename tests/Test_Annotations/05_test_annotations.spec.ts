import {test,expect} from '@playwright/test';

test.skip('TC to run test annotations',async({page})=>{
//never executes
});

test.only('Check the login password',async({page})=>{
//Executes only this test
});

test.fail('The total cart is empty',async({page})=>{
//Fails this test intentionally
expect(90).toBe(100)
});

