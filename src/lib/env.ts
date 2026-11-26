// Environment flags (read at build time).

/**
 * Demo / preview deployment for showing the site to the client before launch.
 * Set NEXT_PUBLIC_DEMO_MODE=true on that deployment (e.g. Vercel env var). When on:
 *  - the whole site is hidden from Google (noindex meta, X-Robots-Tag header, robots.txt Disallow)
 *  - placeholder reviews and the placeholder offer are shown so the full design can be reviewed
 *  - a small "Preview version" bar is shown at the top
 * Turn it OFF for the real launch.
 */
export const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

/** Placeholder (dummy) content is visible in development and in demo mode, never on the live site. */
export const showPlaceholders = process.env.NODE_ENV !== "production" || isDemoMode;
