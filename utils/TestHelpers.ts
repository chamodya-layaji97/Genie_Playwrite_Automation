import { BrowserContext } from '@playwright/test';

export class TestHelpers {

  static async setupSession(context: BrowserContext) {

    await context.addInitScript(() => {
      window.sessionStorage.setItem(
        "oneapp_token",
        "f65924db-4df6-4afe-be8d-df82ad4f6390-735151381217580"
      );

      window.sessionStorage.setItem(
        "device_id",
        "53F7986F-4B8B-4097-849B-62FBEB6748A4"
      );

      window.sessionStorage.setItem("channel", "one_app");
    });
  }
}