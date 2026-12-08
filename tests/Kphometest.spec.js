// import { Kphomepage } from "../pages/Kphomepage";
// import { test, expect } from "@playwright/test";
import {test,expect}from "../Fixtures/test-fixtures";

// let home;

test.describe("Homepage", () => {
  test.beforeEach("url loading", async ({ page }) => {
    await page.goto("/member/myhome/");
    await expect(page).toHaveURL(/myhome/);
    // home = new Kphomepage(page);
  });

  test("verify My Home Text", async ({ page,home }) => {
    await expect(home.myhome).toBeVisible();
    await expect(home.myhome).toHaveText("My Home");
  });

  test("verify your name", async ({ page,home }) => {
    await expect(home.headingname).toHaveText("geetha");
  });

  test("click myaccount", async ({ page,home }) => {
    await home.myAccountClick();
  });

  test("verify My property Text", async ({ page,home }) => {
    await expect(home.myPropertytext).toHaveText("My Properties");
  });
});