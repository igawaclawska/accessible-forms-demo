import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import FormPage, { type Variant } from "./FormPage";
import SuccessPage from "./SuccessPage";

function renderForm(variant: Variant) {
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<FormPage variant={variant} />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </MemoryRouter>
  );
  return userEvent.setup();
}

// jsdom has no layout or colors, so contrast is checked in the browser instead.
async function axeViolations() {
  const { violations } = await axe.run(document.body, {
    rules: { "color-contrast": { enabled: false } },
  });
  return violations.map((v) => v.id);
}

const submit = () => screen.getByRole("button", { name: "Register" });

describe("better form", () => {
  it("has no axe violations, before and after an empty submit", async () => {
    const user = renderForm("better");
    expect(await axeViolations()).toEqual([]);

    await user.click(submit());
    expect(await axeViolations()).toEqual([]);
  });

  it("moves focus to the first invalid field and describes it with its helper and error", async () => {
    const user = renderForm("better");
    await user.click(submit());

    const email = screen.getByRole("textbox", { name: /email address/i });
    expect(email).toHaveFocus();
    expect(email).toBeInvalid();
    expect(email).toHaveAccessibleDescription(/valid email address.*email is required/i);

    // Errors are announced politely as the user meets them, never all at once.
    expect(document.getElementById("email-error")).toHaveAttribute("aria-live", "polite");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("skips valid fields and describes a group's error once, on the fieldset", async () => {
    const user = renderForm("better");
    await user.type(screen.getByRole("textbox", { name: /email address/i }), "name@example.com");
    await user.type(screen.getByLabelText(/^password/i), "12345678");
    await user.click(submit());

    expect(screen.getByRole("checkbox", { name: "Technology" })).toHaveFocus();
    expect(screen.getByRole("group", { name: /select your interests/i })).toHaveAccessibleDescription(
      "Please select at least one interest"
    );
    expect(screen.getByRole("checkbox", { name: "Design" })).not.toHaveAccessibleDescription();
  });

  it("goes to the success page and focuses its heading when every field is valid", async () => {
    const user = renderForm("better");
    await user.type(screen.getByRole("textbox", { name: /email address/i }), "name@example.com");
    await user.type(screen.getByLabelText(/^password/i), "12345678");
    await user.click(screen.getByRole("checkbox", { name: "Music" }));
    await user.click(screen.getByRole("radio", { name: "2-5" }));
    await user.click(screen.getByRole("checkbox", { name: /i agree to the terms/i }));
    await user.click(submit());

    expect(screen.getByRole("heading", { name: "Registration Successful!" })).toHaveFocus();
  });
});

// The poor form is broken on purpose. These tests fail if someone fixes it.
describe("poor form", () => {
  it("still fails axe, including the unlabeled terms checkbox", async () => {
    renderForm("poor");
    expect(await axeViolations()).toContain("label");
  });

  it("leaves focus on the submit button after an empty submit", async () => {
    const user = renderForm("poor");
    await user.click(submit());
    expect(submit()).toHaveFocus();
  });
});
