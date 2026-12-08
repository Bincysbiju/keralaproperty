// import { test, expect } from "@playwright/test";
// import { KpLoginPage } from "../pages/KpLoginPage";
import {test,expect}from "../Fixtures/test-fixtures";
let login;



test.describe("KP login test", () => {
  test.beforeEach("url loading", async ({ page }) => {
  await page.goto("https://keralaproperty.in/member/login/");
});
    // login = new KpLoginPage(page);


  test("valid login", async ({ page ,login}) => {
    // await page.goto("/member/myhome/");
    await login.setValues(process.env.LOGINUSERNAME, process.env.LOGINPASSWORD);
    await login.loginClick();
    await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/");
  });

  test("invalid login", async ({ page ,login}) => {
    // await page.goto("/member/myhome/");
    await login.setValues("geethakumari@gmail.com", "123");
    await login.loginClick();
    await expect(page).toHaveURL("https://keralaproperty.in/member/login/");
  });

  test("verify logo is visible", async ({ page,login }) => {
    await expect(login.logo).toBeVisible();
  });
});