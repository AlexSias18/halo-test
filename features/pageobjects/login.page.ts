import { $ } from '@wdio/globals'
import Page from './page.js';
import allureReporter from '@wdio/allure-reporter';


/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get inputUsername () {
        return $('#user-name');
    }

    public get inputPassword () {
        return $('#password');
    }

    public get btnSubmit () {
        return $('#login-button');
    }

    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    public async login (username: string, password: string) {
        await this.inputUsername.setValue(username);
        const screenshot = await browser.takeScreenshot();
        allureReporter.addAttachment('Enter user', Buffer.from(screenshot, 'base64'), 'image/png');
        await this.inputPassword.setValue(password);
        const screenshotPass = await browser.takeScreenshot();
        allureReporter.addAttachment('Enter password', Buffer.from(screenshotPass, 'base64'), 'image/png');
        await this.btnSubmit.click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    public open () {
        return super.open();
    }
}

export default new LoginPage();
