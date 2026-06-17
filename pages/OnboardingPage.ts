import { Page } from '@playwright/test';

export class OnboardingPage {
  constructor(private page: Page) {}

  async enterName(name: string) {
    await this.page.getByRole('textbox', { name: 'How do you want us to call' })
      .fill(name);

    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async setPin(pin: string) {

    await this.page.getByRole('textbox', { name: 'PIN*', exact: true })
      .fill(pin);

    await this.page.getByRole('textbox', { name: 'Confirm PIN*' })
      .fill(pin);

    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async enterTransactionPin(pin: string) {
    for (const d of pin.split('')) {
      await this.page.getByRole('button', { name: d }).click();
    }
  }
}