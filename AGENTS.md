# Accessible Forms Demo

A React and TypeScript demo that shows each form pattern twice: a poor version that looks fine but fails people using assistive technology, and a better version that works for them. The poor versions are the lesson, so they must stay broken.

## Commands

- `npm run dev` starts the dev server.
- `npm run lint` runs ESLint.
- `npm run build` typechecks with `tsc`, then builds with Vite.
- `npm run deploy` builds and publishes `dist/` to the `deploy` branch, which GitHub Pages serves. Only run it from `main`, and only when asked.

Run lint and build before every PR. The CI workflow in `.github/workflows/ci.yml` does the same, but GitHub Actions doesn't start runs for this repo yet, so don't rely on it.

## Structure

```
src/
  app/                 App routes, Header, Footer
  components/
    ui/                Shared pieces: ErrorMessage, PoorErrorMessage, HelperText, ErrorIcon
    patterns/<name>/   Poor.tsx, Better.tsx, their CSS modules, notes.md
    patterns/types.ts  One props interface per poor/better pair
  form/                fields.ts (values, field order, options), validation.ts,
                       useForm.ts, useFocusFirstError.ts
  pages/               FormPage (variant "poor" | "better"), SuccessPage, TermsPage
  styles/              tokens.css (colors and the focus ring), index.css
```

## Architecture rules

1. **Imports point one way:** `app` and `pages` → `components/patterns` → `components/ui` and `form`. Shared code never imports from a pattern. Lint enforces this.
2. **Poor versions stay broken on purpose.** Don't fix them, and don't make them share markup with the better versions. If a poor version needs a change, keep its accessibility problems intact. axe should still find the missing label on the poor terms checkbox.
3. **A component moves to `components/ui` only when a second pattern uses it.** Until then it stays in its pattern folder.
4. **One pattern, one folder:** poor, better, styles and notes together.
5. **Accessibility conventions live in shared code,** so every component does them the same way (see below).

Changes that only restructure code must not change what users see. Compare both forms before and after, including after an empty submit.

## Accessibility conventions

- **Labels:** every better field has a `<label htmlFor>` or a `<fieldset>` with a `<legend>`. Never use a placeholder as the only label or hint.
- **IDs:** helper text is `${id}-helper` and errors are `${id}-error`. Groups use their `name` instead of `id`.
- **Descriptions:** build `aria-describedby` as `[helperId, errorId].filter(Boolean).join(" ") || undefined`, so the attribute is left out when nothing describes the field. Set `aria-invalid` from the error.
- **Errors:** inline errors use `ErrorMessage`, with `aria-live="polite"` and never `role="alert"`. On submit, `useFocusFirstError` moves focus to the first invalid field in `FIELD_ORDER`. Don't announce every error at once.
- **Groups:** describe a group's error once, on the `<fieldset>`, not on each option.
- **Required fields:** set `required` and show a `*` with `aria-hidden="true"`. Checkbox groups can't use `required`, so add a visually hidden "(required)" to the legend.
- **Hidden text:** use the global `visually-hidden` class for text only screen readers should hear.
- **Custom checkboxes and radios:** keep the native input, hide it visually, and style its label. Never replace it with a clickable `<div>`.
- **Focus:** custom checkboxes and radios draw `--focus-ring` from `tokens.css`. Other controls still use the browser's default ring, which must stay visible: never remove an outline without replacing it. Respect `prefers-reduced-motion` when scrolling.
- **Colors:** use the variables in `styles/tokens.css`. No raw color values in component CSS. The icons still have hard-coded fill and stroke colors, which phase 4 moves to tokens.

## Adding a pattern

1. Create `components/patterns/<name>/` with `Poor.tsx`, `Better.tsx`, their CSS modules, and `notes.md`.
2. Add the shared props interface to `components/patterns/types.ts`.
3. If it needs a new field, add it to `FormValues`, `FIELD` and `FIELD_ORDER` in `form/fields.ts`, and its rule to `form/validation.ts`.
4. Add both versions to `VARIANTS` in `pages/FormPage.tsx`. Pass `required` and `inputRef` to the better version only.
5. In `notes.md`, cover what the poor version gets wrong, what the better one fixes, the WCAG criteria, what an AI agent sees in the accessibility tree, open questions, and a manual checklist.

## Branches

Work on a branch per phase or feature, and open a PR into `develop`. Releases go from `develop` to `main` by PR, then `npm run deploy`.
