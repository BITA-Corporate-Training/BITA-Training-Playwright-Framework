import { Page } from "@playwright/test";


export class SetPageExtensions{
    page: Page;

    constructor(page){
        this.page = page
    }


    async SetTextboxValueByPlaceholderText(placeholderText, textboxValue){
        await this.page.getByPlaceholder(placeholderText).fill(textboxValue);
    }

    async SetTextboxValueByLocator(locator, textboxValue){
        await this.page.locator(locator).fill(textboxValue);
    }

    async SetTextboxValueByDataTestId(testId, textboxValue){
        await this.page.getByTestId(testId).fill(textboxValue);
    }

}