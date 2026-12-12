import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BETTER = "#/";
const POOR = "#/poor-accessibility";

const submit = (page: Page) => page.getByRole("button", { name: "Register" });

// Unlike jsdom, a real browser lets axe check color contrast too.
async function axeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  return violations.map((v) => v.id);
}

test.describe("better form", () => {
  test("has no axe violations, before and after an empty submit", async ({ page }) => {
    await page.goto(BETTER);
    expect(await axeViolations(page)).toEqual([]);

    await submit(page).click();
    await expect(page.getByRole("textbox", { name: /email address/i })).toBeFocused();
    expect(await axeViolations(page)).toEqual([]);
  });

  test("can be completed with the keyboard alone", async ({ page }) => {
    await page.goto(BETTER);
    const focused = (locator: ReturnType<Page["getByRole"]>) =>
      expect(locator).toBeFocused();

    await page.keyboard.press("Tab");
    await focused(page.getByRole("link", { name: "Poor Accessibility" }));
    await page.keyboard.press("Tab");
    await focused(page.getByRole("link", { name: "Enhanced Accessibility" }));

    await page.keyboard.press("Tab");
    await focused(page.getByRole("textbox", { name: /email address/i }));
    await page.keyboard.type("name@example.com");

    await page.keyboard.press("Tab");
    await focused(page.getByLabel(/^password/i));
    await page.keyboard.type("12345678");

    await page.keyboard.press("Tab");
    await focused(page.getByRole("button", { name: "Show password" }));

    await page.keyboard.press("Tab");
    await focused(page.getByRole("checkbox", { name: "Technology" }));
    await page.keyboard.press("Space");
    await expect(page.getByRole("checkbox", { name: "Technology" })).toBeChecked();

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await focused(page.getByRole("radio", { name: "1 (Solo)" }));
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name: "2-5" })).toBeChecked();

    await page.keyboard.press("Tab");
    await focused(page.getByRole("textbox", { name: /additional comments/i }));

    await page.keyboard.press("Tab");
    await focused(page.getByRole("checkbox", { name: /i agree to the terms/i }));
    await page.keyboard.press("Space");

    await page.keyboard.press("Tab");
    await focused(page.getByRole("link", { name: /terms and conditions/i }));
    await page.keyboard.press("Tab");
    await focused(submit(page));
    await page.keyboard.press("Enter");

    await expect(
      page.getByRole("heading", { name: "Registration Successful!" })
    ).toBeFocused();
  });

  test("matches its accessibility tree, before and after an empty submit", async ({ page }) => {
    await page.goto(BETTER);
    await expect(page.locator("form")).toMatchAriaSnapshot({ name: "better-form.aria.yml" });

    await submit(page).click();
    await expect(page.locator("form")).toMatchAriaSnapshot({
      name: "better-form-errors.aria.yml",
    });
  });
});

// The poor form is broken on purpose. These tests fail if someone fixes it.
test.describe("poor form", () => {
  test("still fails axe, including the unlabeled fields", async ({ page }) => {
    await page.goto(POOR);
    expect(await axeViolations(page)).toContain("label");
  });

  test("skips the interest and team size options when tabbing", async ({ page }) => {
    await page.goto(POOR);
    await page.getByRole("textbox").first().focus();

    await page.keyboard.press("Tab");
    await expect(page.locator("#password")).toBeFocused();

    // The options are clickable divs, so Tab jumps straight past them.
    await page.keyboard.press("Tab");
    await expect(page.locator("#additionalComments")).toBeFocused();
  });

  test("matches its accessibility tree, before and after an empty submit", async ({ page }) => {
    await page.goto(POOR);
    await expect(page.locator("form")).toMatchAriaSnapshot({ name: "poor-form.aria.yml" });

    await submit(page).click();
    await expect(page.locator("form")).toMatchAriaSnapshot({
      name: "poor-form-errors.aria.yml",
    });
  });
});
