import { expect, test, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BETTER = "#/";
const POOR = "#/poor-accessibility";

const submit = (page: Page) => page.getByRole("button", { name: "Register" });

// Runs every axe rule, color contrast included, which jsdom can't check.
// Returns one "rule: elements" entry per violation, so a failure names the
// elements to fix. The full results are attached to the Playwright report.
async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  await test.info().attach("axe-results", {
    body: JSON.stringify(results.violations, null, 2),
    contentType: "application/json",
  });
  return results.violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`
  );
}

async function tabTo(page: Page, locator: Locator) {
  await page.keyboard.press("Tab");
  await expect(locator).toBeFocused();
}

// Custom checkboxes and radios hide the native input and draw the focus
// ring on its label instead.
async function expectFocusRing(page: Page, inputId: string) {
  await expect(page.locator(`label[for="${inputId}"]`)).not.toHaveCSS(
    "outline-style",
    "none"
  );
}

test.describe("better form", () => {
  test("has no axe violations, before and after an empty submit", async ({ page }) => {
    await page.goto(BETTER);
    expect(await axeViolations(page)).toEqual([]);

    await submit(page).click();
    await expect(page.getByRole("textbox", { name: /email address/i })).toBeFocused();
    expect(await axeViolations(page)).toEqual([]);
  });

  test("can be completed with the keyboard alone, with a visible focus ring", async ({ page }) => {
    await page.goto(BETTER);
    const email = page.getByRole("textbox", { name: /email address/i });
    await email.focus();
    await page.keyboard.type("name@example.com");

    await tabTo(page, page.getByLabel(/^password/i));
    await page.keyboard.type("12345678");
    await tabTo(page, page.getByRole("button", { name: "Show password" }));

    const technology = page.getByRole("checkbox", { name: "Technology" });
    await tabTo(page, technology);
    await expectFocusRing(page, "interest-tech");
    await page.keyboard.press("Space");
    await expect(technology).toBeChecked();
    await tabTo(page, page.getByRole("checkbox", { name: "Design" }));
    await tabTo(page, page.getByRole("checkbox", { name: "Music" }));

    await tabTo(page, page.getByRole("radio", { name: "1 (Solo)" }));
    await expectFocusRing(page, "teamSize-1");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name: "2-5" })).toBeChecked();

    await tabTo(page, page.getByRole("textbox", { name: /additional comments/i }));

    const terms = page.getByRole("checkbox", { name: /i agree to the terms/i });
    await tabTo(page, terms);
    await expect(terms).not.toHaveCSS("outline-style", "none");
    await page.keyboard.press("Space");

    await tabTo(page, page.getByRole("link", { name: /terms and conditions/i }));
    await tabTo(page, submit(page));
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
  test("still fails axe on the unlabeled terms checkbox", async ({ page }) => {
    await page.goto(POOR);
    expect(await axeViolations(page)).toContain("label: #terms");
  });

  test("skips the interest and team size options when tabbing", async ({ page }) => {
    await page.goto(POOR);
    await page.locator("#email").focus();
    await tabTo(page, page.locator("#password"));

    // The options are clickable divs, so Tab jumps straight past them.
    await tabTo(page, page.locator("#additionalComments"));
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
