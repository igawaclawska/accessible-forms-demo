# Password

Password rules have to be visible and announced before the user types, and the user should be able to check what they typed. Slides 13–14 and 19–20.

## Poor version

- Same problems as the text input: an unconnected label, the rule ("Must be at least 8 characters.") hidden in the placeholder, and an unlinked error.
- No way to show the password, so a typo goes unnoticed until the form rejects it.

## Better version

- Connected label, rule as linked helper text, and errors linked with `aria-describedby` and `aria-invalid`.
- A "Show password" button with `aria-pressed` and `aria-controls`. It's a real `<button type="button">`, so it works by keyboard and doesn't submit the form.
- `autocomplete="new-password"`, so password managers can suggest a strong password.
- Pasting is allowed. Nothing blocks `paste` or `copy`.

## WCAG

1.3.1 Info and Relationships, 1.3.5 Identify Input Purpose, 3.3.1 Error Identification, 3.3.2 Labels or Instructions, 3.3.8 Accessible Authentication (Minimum), 4.1.2 Name, Role, Value.

## What an AI agent sees

```
poor:    textbox "Must be at least 8 characters."
better:  textbox "Password" [required]
         button "Show password"
```

## Open questions

- The toggle changes both its label ("Show" → "Hide password") and `aria-pressed`. Screen readers may then say "Hide password, toggle button, pressed", which is confusing. Pick one: a fixed label "Show password" with `aria-pressed`, or a changing label without it.
- "Please use a valid password format." doesn't say what's wrong (3.3.3). "Password must be at least 8 characters" would.

## Manual check

- [ ] The rule is read together with the field label, before typing
- [ ] The toggle works with Space and Enter, and its new state is announced
- [ ] Pasting a password works, and a password manager offers to fill or generate one
- [ ] The toggle is at least 24×24 pixels (2.5.8)
