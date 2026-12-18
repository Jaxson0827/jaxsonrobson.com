import type Lenis from "lenis";

/** The page's smooth scroller, shared so the menu can pause it while open. */
export const scroller: { lenis: Lenis | null } = { lenis: null };
