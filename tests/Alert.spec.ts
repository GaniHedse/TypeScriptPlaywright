import { test, expect } from '@playwright/test';
import { AlertPage } from '../pages/AlertPage';
import { TestConfig } from '../test.config';

let alertPage: AlertPage;

test.beforeEach(async ({ page }) => {

    const config=new TestConfig(); 
    await page.goto(config.appurl);

    alertPage = new AlertPage(page);

});

test.afterEach(async ({ page }) => {

    await page.close();

});

test('Handle Simple Alert', async () => {

    await alertPage.handleSimpleAlert();

    expect(await alertPage.getResultMessage())
        .toContain('You successfully clicked an alert');

});

test('Handle Confirm Alert Accept', async () => {

    await alertPage.handleConfirmAlertAccept();

    expect(await alertPage.getResultMessage())
        .toContain('You clicked: Ok');

});

test('Handle Confirm Alert Dismiss', async () => {

    await alertPage.handleConfirmAlertDismiss();

    expect(await alertPage.getResultMessage())
        .toContain('You clicked: Cancel');

});

test('Handle Prompt Alert', async () => {

    const name = 'Ganesh';

    await alertPage.handlePromptAlert(name);

    expect(await alertPage.getResultMessage())
        .toContain(name);

});