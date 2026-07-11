import { expect, Locator, Page } from "@playwright/test";

export class HomePage {
    page: Page;
    product: Locator;
    
    constructor(page: Page)
    {
        this.page = page;
        this.product = page.locator('//a[contains(text(),"Products")]');

    }

    async navigateToProducts(){
        await this.product.isVisible();
        //await this.product.screenshot({path:'partialScreenshotProducts.png'});
        //await this.product.click();
    }

    async searchForProduct(product: string){
         //await page.locator("input#search_product").fill(product);
        //const submitButton: boolean = await page.locator("button#submit_search").isVisible();
        //expect(submitButton).toBeTruthy();
        //await page.locator("button#submit_search").click();
    }

    async addToCart(){
        //await page.locator('//a[contains(text(),"Add to cart")]').nth(4).click();
        //page.waitForLoadState();
    }

    async downloadUploadFile(){
        //Download and Upload File
        //const downloadPromise = page.waitForEvent('download');
        //await page.getByRole('button',{name: 'Download'}).click();
        //await downloadPromise;

        //await page.locator('#fileInput').click();
        //await page.locator('#fileInput').setInputFiles('C:\\Users\\Siddhant\\Downloads\\Siddhant_Resume_11_07_2026.pdf');
    }
}