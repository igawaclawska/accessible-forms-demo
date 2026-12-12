import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

// jsdom has no layout, so it lacks the APIs useFocusFirstError calls
// after it moves focus.
window.matchMedia ??= (query: string) =>
  ({ matches: false, media: query }) as MediaQueryList;
Element.prototype.scrollIntoView ??= () => {};
