import {test, expect, Locator} from '@playwright/test';
import { MainClass } from '../pageObjects/mainClass';

test('validate the title of the page', async function({page}){              //normal function  //browser fixture (It comes by default by playwright module and its globally available to each and every test throughout project)

        //const context = await browser.newContext();               //create a new incognito browser context (no cookies or cache)
        //const page = await context.newPage();                     // create a page instance
        
        const mainClass: MainClass = new MainClass(page);
        await mainClass.goTo("https://automationexercise.com/");
        await mainClass.homepage.navigateToProducts();
});

test('validate the title of the page 1', async ({browser}) => {                //arrow function
        const context = await browser.newContext();               //create a new incognito browser context (no cookies or cache)
        const page = await context.newPage(); 
        const mainClass: MainClass = new MainClass(page);
        await mainClass.goTo("https://nutrienagsolutions.com/");
        await expect(page).toHaveTitle("Nutrien Ag Solutions");
        const [newPage] = await Promise.all(
          [
              context.waitForEvent('page'),  //listen for any new page pending, rejected, fulfilled
              await page.locator('//a[contains(text(),"Nutrien Solutions")]').first().click()
          ]);
        await newPage.waitForLoadState();
});