import { test as base, expect } from '@playwright/test';
import { KpLoginPage } from '../pages/KpLoginPage';
import { Kphomepage } from '../pages/Kphomepage';
import { Kpaddpropertypage } from '../pages/Kpaddpropertypage';

export const test = base.extend({
  login: async ({ page }, use) => {
    const login = new KpLoginPage(page);
    await use(login);
  },

  home: async ({ page }, use) => {
    const home = new Kphomepage(page);
    await use(home);
  },

  addProperty: async ({ page }, use) => {
    const addProperty = new Kpaddpropertypage(page);
    await use(addProperty);
  },
});

export { expect };