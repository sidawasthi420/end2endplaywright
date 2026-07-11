import {test, expect, Locator} from '@playwright/test';

test('validate the title of the page', async function({browser}){              //normal function  //browser fixture (It comes by default by playwright module and its globally available to each and every test throughout project)
        const context = await browser.newContext();               //create a new incognito browser context (no cookies or cache)
        const page = await context.newPage();                     // create a page instance
        await page.goto('https://automationexercise.com/');       //navigate to the url
        //await expect(page).toHaveTitle("Automation Exercise");          //Assertion for validating page title

        //page.locator()     //Method to identify element on webpage    [CSS or xpath]
        const product:Locator = page.locator('//a[contains(text(),"Products")]');
        await product.isVisible();
        await product.click();
        //await page.locator("input#search_product").fill('tshirt');
        //const submitButton: boolean = await page.locator("button#submit_search").isVisible();
        //expect(submitButton).toBeTruthy();
        //await page.locator("button#submit_search").click();
        //await page.locator('//a[contains(text(),"Add to cart")]').nth(4).click();
        //page.waitForLoadState();
});

test('validate the title of the page 1', async ({browser}) => {                //arrow function
        const context = await browser.newContext();               //create a new incognito browser context (no cookies or cache)
        const page = await context.newPage(); 
        await page.goto('https://nutrienagsolutions.com/');
        await expect(page).toHaveTitle("Nutrien Ag Solutions");
        const [newPage] = await Promise.all(
          [
              context.waitForEvent('page'),  //listen for any new page pending, rejected, fulfilled
              await page.locator('//a[contains(text(),"Nutrien Solutions")]').first().click()
          ]);
        await newPage.waitForLoadState();
});