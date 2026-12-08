export class Kphomepage {
  constructor(page) {
    this.page = page;
    this.headingname = page.getByRole("heading", { name: "geetha" });
    this.myhome = page.getByRole("heading", { name: "My Home" });
    this.myPropertytext = page.getByText("My Properties");
    this.myaccount = page.getByRole("link", { name: "My Account" });
    this.addproperty = page.getByRole("link", { name: /add property/i });
  }

  async myAccountClick() {
    await this.myaccount.click();
  }

  async addPropertyClick() {
    await this.addproperty.click();
  }
}