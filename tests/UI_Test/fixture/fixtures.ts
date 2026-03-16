import { test as base } from 'playwright-bdd';
import * as pages from '../page/index';
import { Page } from '@playwright/test';

type MyFixtures = {
  loginPage: pages.LoginPage;
};

const createTestFunction =
  <T extends new (page: Page) => InstanceType<T>>(PageClass: T) =>
  (
    { page }: { page: Page },
    use: (fixture: InstanceType<T>) => Promise<void>
  ) =>
    use(new PageClass(page));

export const test = base.extend<MyFixtures>({
  loginPage: createTestFunction(pages.LoginPage),
});

// export const test = base.extend<MyFixtures>({
//     loginPage: async ({page}, use) =>{
//         const loginObj = new pages.LoginPage(page);
//         await use(loginObj);}});
