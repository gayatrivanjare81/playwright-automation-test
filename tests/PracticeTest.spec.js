import { test, expect } from '@playwright/test';
import { LoginPage } from '../POM/LoginPage';
import dotenv from 'dotenv';

dotenv.config({ path: './utils/credentials.env' });

test('Valid Login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();

    console.log(process.env.SAUCE_USERNAME);
    console.log(process.env.SAUCE_PASSWORD);
    
  await loginPage.login(
    process.env.SAUCE_USERNAME,
    process.env.SAUCE_PASSWORD
  );

  //await expect(page).toHaveURL(/inventory/);
});
