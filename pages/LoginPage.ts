import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async login(
    mobile: string,
    otp: string,
    nic: string,
    pin: string
  ) {

    await this.page.getByRole('button', { name: 'Get Started' }).click();

    await this.page
      .getByRole('textbox', { name: 'Enter mobile number*' })
      .fill(mobile);

    await this.page.getByRole('img', { name: 'checkbox' }).click();

    await this.page.getByRole('button', { name: 'Continue' }).click();

    await this.page
      .getByRole('textbox', { name: 'Enter the code*' })
      .fill(otp);

    await this.page
      .getByRole('textbox', { name: 'Enter the NIC number*' })
      .fill(nic);

    await this.page.getByRole('button', { name: 'Continue' }).click();

    // Enter PIN
    for (const digit of pin.split('')) {
      await this.page.getByRole('button', { name: digit }).click();
    }
  }
}