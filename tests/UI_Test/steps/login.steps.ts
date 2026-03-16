import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';

const { Given, When, Then } = createBdd(test);

// Given('I navigate to {string}', async ({page}, url) => {
// await page.goto(url);
Given('I navigate to {string}', async ({ loginPage, page }, url) => {
  await loginPage.navigateToUrl(url);

  //await page.pause();
});

// Given('I click on My account', async ({page}) => {
//   await page.getByRole('button', { name: 'My account' }).click();
Given('I click on My account', async ({ loginPage }) => {
  await loginPage.clickMyAccount();
});

//Given('I enter E-Mail Address {string}', async ({page}, emailaddress) => {
//await page.getByPlaceholder('E-Mail Address').fill(emailaddress);

// Given('I enter E-Mail Address {string}', async ({Page}, emailaddress) => {
// await page.getByPlaceholder('E-Mail Address').fill(emailaddress);
Given(
  'I enter E-Mail Address {string}',
  async ({ loginPage }, emailaddress) => {
    await loginPage.enterEmailAddress(emailaddress);
  }
);

// Given('I enter password {string}', async ({page}, password) => {
//   await page.getByPlaceholder('Password').fill(password);
Given('I enter password {string}', async ({ loginPage }, password) => {
  await loginPage.enterPassword(password);
});

// When('I click on submit button', async ({page}) => {
//   await page.locator("input[value='Login']").click();

When('I click on submit button', async ({ loginPage }) => {
  await loginPage.clickSubmit();
});

Then('I should verify url contains {string}', async ({ page }, looged_URL) => {
  await expect(page).toHaveURL(new RegExp(looged_URL));
});

Then(
  'I should verify user is not able to login and url contains {string}',
  async ({ page }, Unlooged_URL) => {
    await expect(page).toHaveURL(new RegExp(Unlooged_URL));
  }
);
