import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const list = window.matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
}

/**
 * The visitor's reduced-motion preference, safe to read while hydrating.
 *
 * The server cannot know the preference, so it renders as if motion were
 * allowed. Motion's `useReducedMotion` returns the real value on the client's
 * very first render: for a visitor who prefers reduced motion, that render no
 * longer matched the server HTML and hydration failed (React error #418).
 * Here the first render uses the server's value, and React renders again with
 * the real one as soon as hydration is done. CSS already stops the motion from
 * the first paint (`prefers-reduced-motion` rules and `motion-reduce:`).
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
