# Terms checkbox

A single checkbox needs its label connected just like a text field. Without it, the checkbox has no name at all. Slides 11–12.

## Poor version

- The checkbox is a real `<input>`, but its `<label>` has no `htmlFor`. The checkbox has no accessible name. This is the one problem axe reports on the poor form.
- Clicking the label text doesn't toggle the checkbox, so the click target is only the small box.
- The terms link opens a new tab without saying so.

## Better version

- `<label htmlFor="terms">` names the checkbox and makes the whole label clickable.
- `required`, `aria-invalid` and a linked error message.
- The link says "(opens in a new tab)" in visually hidden text.

## WCAG

1.3.1 Info and Relationships, 2.5.8 Target Size (Minimum), 3.3.2 Labels or Instructions, 4.1.2 Name, Role, Value.

## What an AI agent sees

```
poor:    checkbox [checked=false]
better:  checkbox "I agree to the terms and conditions (opens in a new tab)" [checked=false]
```

The poor checkbox is a control with no name. An agent can't tell what it agrees to.

## Open questions

- The link inside the label makes the checkbox's name include "(opens in a new tab)". Moving the link out of the label, or giving the checkbox a shorter name, would read better.

## Manual check

- [ ] Clicking the label text toggles the checkbox
- [ ] The screen reader reads the full label with the checkbox (expected, record in phase 6)
- [ ] The link says it opens a new tab, and opens the terms page
