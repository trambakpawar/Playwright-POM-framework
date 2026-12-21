import { test as base } from '@playwright/test';
import { DirectoryPage } from '../../src/pages/directory.page';


type myFixture = {
    directoryPage: DirectoryPage;
}

export const test = base.extend<myFixture>({
    directoryPage: async ({ page }, use) => {
        const directoryPage = new DirectoryPage(page);
        await directoryPage.navigate('/');
        await directoryPage.expectTitle('OrangeHRM');
        await use(directoryPage);
    }
});

export { expect } from '@playwright/test';