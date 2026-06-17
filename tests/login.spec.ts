import { test } from '@playwright/test';
import { TestHelpers } from '../utils/TestHelpers';
import { LoginPage } from '../pages/LoginPage';
import data from '../data/testData.json';
import { Logger } from '../utils/Logger';

test.beforeEach(async ({ context }) => {
  await TestHelpers.setupSession(context);
});

test('Login Flow', async ({ page }) => {

  Logger.info('Starting login flow');

  await page.goto(
    'https://genie-web-stg.finpal.lk/onboarding/onboarding'
  );

  const login = new LoginPage(page);

  await login.login(
    data.user.mobile,
    data.user.otp,
    data.user.nic,
    data.user.pin
  );
});