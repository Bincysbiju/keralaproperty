export class Kpaddpropertypage {
  constructor(page) {
    this.page = page;
    this.pageHeading = page.getByRole("heading", { name: "Add Property" });

    // Dropdowns
    this.propertyFor = page.locator("select").nth(0);
    this.listingPlan = page.locator("select").nth(1);
    this.category = page.locator("select").nth(2);
    this.district = page.locator("select").nth(3);
    this.location = page.locator("select").nth(4);

    // Text & Number inputs
    this.propertyLabel = page.locator("input[type='text']").nth(0);
    this.expectedPrice = page.locator("input[type='text']").nth(1);
    this.beds = page.locator("input[type='text']").nth(2);
    this.baths = page.locator("input[type='text']").nth(3);

    // Address, Title, Summary (iframe) & Photo
    this.address = page.locator("textarea").first();
    this.adTitle = page.locator("#introlabel");
    this.summary = page.frameLocator("iframe").first().locator("body");
    this.photoInput = page.locator("input[type='file']");
    this.submitBtn = page.getByRole("button", { name: /submit/i });
  }

  async fillPropertyForm(data) {
    await this.propertyFor.selectOption({ label: data.propertyFor });
    await this.listingPlan.selectOption({ label: data.listingPlan });
    await this.propertyLabel.fill(data.propertyLabel);
    await this.category.selectOption({ label: data.category });
    await this.expectedPrice.fill(String(data.expectedPrice));
    await this.beds.fill(String(data.beds));
    await this.baths.fill(String(data.baths));
    await this.district.selectOption({ label: data.district });
    await this.location.selectOption({ label: data.location });
    await this.address.fill(data.address);
    await this.adTitle.fill(data.adTitle);
    await this.summary.click();
    await this.summary.fill(data.summary);

    // if (data.photoPath) {
    //   await this.photoInput.setInputFiles(data.photoPath);
    // }
  }

  async submitForm() {
    await this.submitBtn.click();
  }
}