# Text input

A visible label isn't enough: it has to be connected to its input, and hints and errors have to be connected too. Slides 11–14 and 19–20.

## Poor version

- The `<label>` has no `htmlFor`, so it isn't connected to the input. It only looks like a label.
- The helper text sits in `placeholder`. Browsers then use it as the field's name, and it disappears as soon as the user types.
- The error is plain text below the field. Nothing tells assistive tech that the field is invalid or which text belongs to it.
- The form sets `autoComplete="off"`, which asks browsers not to autofill the email. Many browsers and password managers ignore it, but there's no `autocomplete="email"` to tell them what the field is for.

## Better version

- `<label htmlFor="email">` connects the label, so the field's name is "Email Address".
- The helper text is a separate paragraph, linked with `aria-describedby`. It stays visible while typing.
- On error, the field gets `aria-invalid="true"`, and the error's ID is added to `aria-describedby` after the helper text.
- `type="email"` and `autocomplete="email"` let browsers fill the field and show the right phone keyboard.
- `required` plus a visible `*` that is hidden from screen readers, so `required` is announced only once.
- If this is the first invalid field on submit, focus moves here.

## WCAG

1.3.1 Info and Relationships, 1.3.5 Identify Input Purpose, 3.3.1 Error Identification, 3.3.2 Labels or Instructions, 4.1.2 Name, Role, Value.

## What an AI agent sees

From the accessibility snapshot (the view Playwright MCP gives an agent):

```
poor:    textbox "Enter a valid email address (e.g., name@example.com)."
better:  textbox "Email Address" [required]
```

In the poor version the agent sees the hint as the field's name and never learns the field is for an email address.

## Open questions

- "Oops! That doesn't look like a valid email. Try again." doesn't say what a valid one looks like (3.3.3 Error Suggestion). Something like "Enter an email address like name@example.com" would be clearer.

## Manual check

- [ ] Tab to the field: the screen reader says "Email Address, edit text, required" and then the helper text (expected, record the real output in phase 6)
- [ ] Submit empty: focus lands here and the error is read with the field
- [ ] Type a valid address: the error disappears and isn't announced again
- [ ] At 400% zoom, the label, helper text and error stay readable without horizontal scrolling
