import { test as base, expect, type APIRequestContext } from '@playwright/test';

import { LoginPage } from '../pages/login.page';
import { HeaderComponent } from '../components/header.component';
import { UsersApi } from '../api/users.api';
import { environment } from '../config/environment.config';

type FrameworkFixtures = {
  loginPage: LoginPage;
  header: HeaderComponent;
  usersApi: UsersApi;
  apiContext: APIRequestContext;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  apiContext: async ({ playwright }, use) => {
    const headers: Record<string, string> = {
      Accept: 'application/json',
    };

    if (environment.API_TOKEN) {
      headers.Authorization = `Bearer ${environment.API_TOKEN}`;
    }

    const context = await playwright.request.newContext({
      baseURL: environment.API_BASE_URL,
      extraHTTPHeaders: headers,
    });

    await use(context);
    await context.dispose();
  },

  usersApi: async ({ apiContext }, use) => {
    await use(new UsersApi(apiContext));
  },
});

export { expect };
