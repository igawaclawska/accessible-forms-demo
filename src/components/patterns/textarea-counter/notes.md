# Textarea with character counter

A live counter should tell screen reader users how much room is left without reading every keystroke aloud. Slides 17–18, based on "Making a character count component more accessible" (dav-idc.com).

## Poor version

- An unconnected label, and the limit hidden in the placeholder ("Optional. Max 100 characters."), which becomes the field's name.
- No counter, so the user only finds out about the limit when typing stops working.

## Better version

- Connected label.
- Two copies of the counter. The visible one is `aria-hidden`, so it isn't read twice. A visually hidden copy is an `aria-live="polite"` region linked with `aria-describedby`.
- The hidden copy updates 2 seconds after the user stops typing, so the screen reader says "87 out of 100 characters left" in a pause, not after every key.
- `maxLength` and the form both cut input at the same 100-character limit. `validation.ts` also checks the length, and its error is rendered and linked, but the UI can't currently trigger it. It's a safety net.

## WCAG

1.3.1 Info and Relationships, 3.3.2 Labels or Instructions, 4.1.3 Status Messages.

## What an AI agent sees

```
poor:    textbox "Optional. Max 100 characters."
better:  textbox "Additional Comments"
         StaticText "Optional. 100 out of 100 characters left."
```

## Open questions

- The hidden counter uses its own `left: -9999px` class instead of the shared `visually-hidden` utility. Unify them.
- Live regions behave differently across screen readers. This is the pattern most worth recording on VoiceOver and NVDA in phase 6.

## Manual check

- [ ] Typing quickly produces no announcements, and a pause produces one
- [ ] The count is read once, not twice
- [ ] Typing stops at 100 characters, and the visible counter shows 0
