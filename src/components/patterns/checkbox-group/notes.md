# Checkbox group

Custom-looking checkboxes can still be real checkboxes. Style the label and hide the native input visually, not from assistive tech. Slides 15–16.

## Poor version

- Each option is a `<div>` with `onClick`. It has no role, no checked state and can't be reached with Tab.
- The selection exists only as a CSS class, so nothing outside the screen knows what's selected.
- The group label is a plain `<div>`, so options aren't grouped.

## Better version

- `<fieldset>` and `<legend>` group the options and give the group its name.
- Each option is a native `<input type="checkbox">` with a connected `<label>`. The input is hidden visually with `appearance: none; opacity: 0`, and the styled label shows the state. Keyboard, focus and checked state come from the browser.
- The focus ring is drawn on the label when its input has focus.
- The error is described once, on the fieldset. Repeating it on every checkbox would make a screen reader read it for each option.
- Checkbox groups can't use `required`, so the legend has a visually hidden "(required)" next to the visible `*`.

## WCAG

1.3.1 Info and Relationships, 2.1.1 Keyboard, 2.4.7 Focus Visible, 3.3.1 Error Identification, 4.1.2 Name, Role, Value.

## What an AI agent sees

```
poor:    StaticText "Select your interests:"
         generic clickable [onclick] "Technology"
better:  group "Select your interests: (required)"
           checkbox "Technology" [checked=false]
```

The agent can only guess that the poor options are clickable. It can't tell they're checkboxes or whether one is selected.

## Open questions

- In Windows high contrast mode the hidden input and the label styling may lose the selected state. Check in phase 4.

## Manual check

- [ ] Tab reaches each option, and Space toggles it
- [ ] The screen reader announces the group name when entering, and each option as "checkbox, not checked" (expected, record in phase 6)
- [ ] After an empty submit, the group's error is read once
- [ ] The focus ring is visible on every option
