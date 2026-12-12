import { useEffect, useRef } from "react";

// After each submit, moves focus to the first field with an error, so a
// screen reader announces that field's label, invalid state and error text.
// It runs after render, once aria-invalid and the error message are in place.
export default function useFocusFirstErrorField(
  errors,
  refs,
  fieldOrder,
  submitCount
) {
  const handledSubmit = useRef(0);

  useEffect(() => {
    if (submitCount === handledSubmit.current) return;
    handledSubmit.current = submitCount;

    const firstError = fieldOrder.find((field) => errors[field]);
    if (!firstError) return;

    const ref = refs[firstError];
    const element = Array.isArray(ref) ? ref[0]?.current : ref?.current;
    if (!element) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    element.focus({ preventScroll: true });
    element.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }, [errors, refs, fieldOrder, submitCount]);
}
