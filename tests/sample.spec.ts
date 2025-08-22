import {SetPageExtensions} from '../extension/SetPageExtensions.ts';
import {LoginConstants} from '../constants/LoginConstants.ts';
import {ClickPageExtensions} from '../extension/ClickPageExtension.ts'
import test, { expect, Page } from '@playwright/test'; 

let page: Page;

test.beforeEach('Setup Screen', async({browser})=>{

    page = await browser.newPage();

    const setPageExtensions = new SetPageExtensions(page);
    const clickPageExtensions = new ClickPageExtensions(page);

    await page.goto(`${process.env.url}`);

    await setPageExtensions.SetTextboxValueByPlaceholderText(LoginConstants.usernamePlaceholderText, process.env.email);
    await setPageExtensions.SetTextboxValueByPlaceholderText(LoginConstants.passwordPlaceholdertext, process.env.password);
    
    await clickPageExtensions.ClickButtonByRole(LoginConstants.loginButtonName);

    await page.waitForLoadState('networkidle');

})


test('TC01-Verify Url', async()=>{
    let currentScreenUrl =  page.url();
    expect(currentScreenUrl).toBe(`${process.env.url}inventory.html`);
    console.log('Website Url Verified');
    
    
})

test('TC02-Verify Title', async()=>{
    let currentScreenTitle = await page.title();
    expect(currentScreenTitle).toBe(`${process.env.title}`);
    console.log('Title Verified');
    
})

test.afterEach('TearDown Screen', async()=>{
    await page.close;
})