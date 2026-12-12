# Radio group

Native radio buttons give arrow-key navigation and "1 of 3" announcements for free. A custom look doesn't need custom behavior. Slides 15–16, and the SitePoint article "Replacing radio buttons without replacing radio buttons".

## Poor version

- A `<label>` with nothing to label serves as the group heading.
- Each option is a `<div>` with `onClick` and a drawn circle. No role, no keyboard access, no selected state outside the CSS.

## Better version

- `<fieldset>` and `<legend>` group the options.
- Each option is a native `<input type="radio">` sharing one `name`, hidden visually with the label styled instead. Tab enters the group, and arrow keys move between options.
- `required` is set on the radios, and the error is described once, on the fieldset.

## WCAG

1.3.1 Info and Relationships, 2.1.1 Keyboard, 2.4.7 Focus Visible, 3.3.1 Error Identification, 4.1.2 Name, Role, Value.

## What an AI agent sees

```
poor:    LabelText "Team Size:"
         generic clickable [onclick] "1 (Solo)"
better:  group "Team Size:"
           radio "1 (Solo)" [checked=false]
```

## Open questions

- Chrome's accessibility snapshot doesn't show `required` on the radios. Check whether screen readers announce it. If not, add a visually hidden "(required)" to the legend, as the checkbox group does.
- Same Windows high contrast check as the checkbox group (phase 4).

## Manual check

- [ ] Tab enters the group once, and arrow keys move and select
- [ ] The screen reader says the group name and "radio button, 1 of 3" (expected, record in phase 6)
- [ ] After an empty submit, the group's error is read once
