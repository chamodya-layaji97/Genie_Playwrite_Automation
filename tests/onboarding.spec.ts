import { test } from '@playwright/test';
import { TestHelpers } from '../utils/TestHelpers';
import { OnboardingPage } from '../pages/OnboardingPage';
import data from '../data/testData.json';

test.beforeEach(async ({ context }) => {
  await TestHelpers.setupSession(context);
});

test('Onboarding Flow', async ({ page }) => {

  await page.goto('https://genie-web-stg.finpal.lk/onboarding/onboarding');

  const onboarding = new OnboardingPage(page);

  await onboarding.enterName(data.user.name);

  await onboarding.setPin(data.user.pin);

  await onboarding.enterTransactionPin(data.user.pin);
});