import { Page, Locator } from '@playwright/test';
import { BaseMethods } from '../baseMethods/BaseMethods.spec';

export class AlertPage extends BaseMethods {

    private readonly simpleAlertBtn: Locator;
    private readonly confirmAlertBtn: Locator;
    private readonly promptAlertBtn: Locator;
    private readonly resultText: Locator;

    constructor(page: Page) {

        super(page);

        this.simpleAlertBtn = page.locator("//button[text()='Click for JS Alert']");
        this.confirmAlertBtn = page.locator("//button[text()='Click for JS Confirm']");
        this.promptAlertBtn = page.locator("//button[text()='Click for JS Prompt']");
        this.resultText = page.locator("#result");
    }

    async handleSimpleAlert() {

        await this.acceptAlert();
        await this.click(this.simpleAlertBtn);

    }

    async handleConfirmAlertAccept() {

        await this.acceptAlert();
        await this.click(this.confirmAlertBtn);

    }

    async handleConfirmAlertDismiss() {

        await this.dismissAlert();
        await this.click(this.confirmAlertBtn);

    }

    async handlePromptAlert(text: string) {

        await this.acceptPromptAlert(text);
        await this.click(this.promptAlertBtn);

    }

    async getResultMessage(): Promise<string> {

        return await this.getText(this.resultText);

    }
}