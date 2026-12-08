import { test, expect } from "@playwright/test";
import { Kphomepage } from "../pages/Kphomepage";
import { Kpaddpropertypage } from "../pages/Kpaddpropertypage";

let home;
let addProperty;

test.describe("Add Property Page", () => {
  test.beforeEach("go to add property", async ({ page }) => {
    await page.goto("/member/myhome/");
    await expect(page).toHaveURL(/myhome/i);

    home = new Kphomepage(page);
    await home.addPropertyClick();

    await expect(page).toHaveURL(/add-property/i);
    addProperty = new Kpaddpropertypage(page);
  });

  test("verify add property page heading", async ({ page }) => {
    await expect(addProperty.pageHeading).toBeVisible();
  });

test("fill add property form", async ({ page }) => {
    await addProperty.fillPropertyForm({
      propertyFor: "For Sale",
      listingPlan: "Regular Listing",
      propertyLabel: "Modern Villa in Trivandrum",
      category: "House",
      expectedPrice: "5500000",
      beds: "3",
      baths: "3",
      district: "Thiruvananthapuram",
      location: "Attingal",
      address: "Near Technopark Phase 1, Thiruvananthapuram",
      adTitle: "3 BHK Independent House for Sale",
      summary: "Spacious 3 BHK house with easy highway access.",
      // photoPath: "C:/Users/prave/OneDrive/Desktop/praveen/sample.jpg",
    });
 

    // await addProperty.submitForm();
  });
});