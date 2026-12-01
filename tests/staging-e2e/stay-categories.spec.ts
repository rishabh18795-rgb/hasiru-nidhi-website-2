import { expect, test, type Page } from "@playwright/test";

/** Regression: a category chosen with a card must be shown by the filter form and survive further filtering. */
const CATEGORIES = [["farm-stay", "Farm stays"], ["village-homestay", "Village homestays"], ["cottage", "Cottages"], ["eco-retreat", "Eco-retreats"], ["family-getaway", "Family getaways"], ["cycling-friendly", "Cycling-friendly stays"]] as const;

/** On narrow screens the filter form sits inside a collapsible panel; it starts open when a filter is active. */
async function visibleForm(page: Page) {
  // wait for the (re)loaded page before asking what is visible, or a still-loading page looks like a closed panel
  await page.waitForLoadState("load");
  await expect(page.locator("p[aria-live='polite']")).toBeVisible();
  if (await page.locator("aside summary").isVisible()) {
    const panel = page.locator("aside details");
    if (!(await panel.evaluate((d) => (d as HTMLDetailsElement).open))) await page.locator("aside summary").click();
  }
  const form = page.locator("aside form").filter({ visible: true }).first();
  await expect(form).toBeVisible();
  return form;
}

test("all six category cards filter the results, and the category survives other filters", async ({ page }) => {
  await page.goto("/stays");
  for (const [slug, name] of CATEGORIES) {
    await page.getByRole("list", { name: "Stay categories" }).getByRole("link", { name: new RegExp(`^${name}`) }).click();
    await expect(page).toHaveURL(new RegExp(`category=${slug}`));
    await expect(page.locator("p[aria-live='polite']")).toContainText(`in ${name}`);
    for (const select of await page.locator("aside select[name='category']").all()) await expect(select).toHaveValue(slug);

    // applying another filter keeps the category
    const form = await visibleForm(page);
    await form.locator("input[name='guests']").fill("2");
    await form.getByRole("button", { name: "Apply filters" }).click();
    await expect(page).toHaveURL(new RegExp(`category=${slug}.*guests=2|guests=2.*category=${slug}`));
    for (const select of await page.locator("aside select[name='category']").all()) await expect(select).toHaveValue(slug);
    await expect((await visibleForm(page)).locator("input[name='guests']")).toHaveValue("2");
  }
});
